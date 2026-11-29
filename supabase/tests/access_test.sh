#!/usr/bin/env bash
# LOCAL TESTING ONLY: runs access checks against a throwaway Postgres with the Supabase roles emulated.
# Usage: PGHOST=... PGPORT=... PGUSER=postgres ./access_test.sh <database>   (uses synthetic data only)
set -u
DB=$1; pass=0; fail=0
run() { # role, sub (user id or ''), expect (allow|deny), label, sql
  local out
  out=$(psql -X -q -v ON_ERROR_STOP=1 -d "$DB" -Atc "begin; set local role $1; select set_config('request.jwt.claim.sub', '$2', true); $5; rollback;" 2>&1)
  local rc=$?
  # a SELECT that returns zero rows under RLS counts as denied when the table has rows
  if [[ $rc -eq 0 && "$5" == select* && "$(echo "$out" | tail -1)" == "0" ]]; then rc=9; fi
  # an UPDATE/DELETE ... RETURNING that touched no rows (filtered out by RLS) also counts as denied
  if [[ $rc -eq 0 && "$5" == *returning* ]] && ! grep -qx 1 <<<"$out"; then rc=9; fi
  local got=$([[ $rc -eq 0 ]] && echo allow || echo deny)
  if [[ $got == "$3" ]]; then pass=$((pass+1)); printf "PASS  %-14s %-6s %s\n" "$1" "$got" "$4"
  else fail=$((fail+1)); printf "FAIL  %-14s %-6s %s  -> %s\n" "$1" "$got" "$4" "$(echo "$out" | tail -1 | cut -c1-90)"; fi
}
A=11111111-1111-1111-1111-111111111111; B=22222222-2222-2222-2222-222222222222
C="insert into public.contact_submissions (name,email,message,topic,preferred_contact) values ('Test','qa@test.example','hello','idea','Email')"
N="insert into public.newsletter_signups (email,source) values ('qa2@test.example','footer') on conflict (email) do nothing"
for role in anon authenticated; do
  for sub in "" $A; do
    [[ $role == anon && -n $sub ]] && continue
    who=$role; [[ -n $sub ]] && who="$role(user A)"
    run $role "$sub" deny "$who: read contact messages"      "select count(*) from public.contact_submissions"
    run $role "$sub" deny "$who: add contact message"        "$C"
    run $role "$sub" deny "$who: change message status"      "update public.contact_submissions set status='closed' returning 1"
    run $role "$sub" deny "$who: delete contact messages"    "delete from public.contact_submissions returning 1"
    run $role "$sub" deny "$who: read newsletter list"       "select count(*) from public.newsletter_signups"
    run $role "$sub" deny "$who: add newsletter email"       "$N"
    run $role "$sub" deny "$who: delete newsletter emails"   "delete from public.newsletter_signups returning 1"
  done
done
run authenticated $B deny "authenticated(user B): read contact messages" "select count(*) from public.contact_submissions"
# What the website's server must still be able to do
run service_role "" allow "server: contact form insert"            "$C"
run service_role "" allow "server: newsletter insert (repeat-safe)" "$N; $N"
run service_role "" allow "server: Enquiries list"                 "select count(*)+1 from public.contact_submissions"
run service_role "" allow "server: Enquiries status update"        "update public.contact_submissions set status='replied' where email='seed@test.example'"
run service_role "" allow "server: rate-limit count"               "select count(*)+1 from public.contact_submissions where created_at > now() - interval '1 hour' and email='qa@test.example'"
run service_role "" deny  "server: edit message text"              "update public.contact_submissions set message='x'"
run service_role "" deny  "server: delete messages"                "delete from public.contact_submissions"
run service_role "" deny  "server: bad email rejected by DB"       "insert into public.contact_submissions (name,email,message) values ('T','not-an-email','hi')"
run service_role "" deny  "server: 6000-char message rejected"     "insert into public.contact_submissions (name,email,message) values ('T','a@test.example',repeat('x',6000))"
run service_role "" deny  "server: invalid status rejected"        "update public.contact_submissions set status='hacked'"
echo "== $pass passed, $fail failed"
