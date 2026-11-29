-- Read-only security check. Paste into Supabase > SQL Editor and run. It changes nothing.
-- Every query should return NO ROWS, except the last one (a summary of the two form tables).

-- 1. Tables in exposed schemas without row level security
select 'table without RLS' as problem, n.nspname as schema, c.relname as name
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where c.relkind in ('r', 'p') and n.nspname in ('public', 'graphql_public') and not c.relrowsecurity

union all
-- 2. Any policy that lets the public API roles in (this project needs none)
select 'policy for public roles', schemaname, tablename || ' / ' || policyname || ' (' || cmd || ')'
from pg_policies
where schemaname = 'public' and (roles && array['public', 'anon', 'authenticated']::name[])

union all
-- 3. Table or view privileges still granted to anon / authenticated in public
select 'grant to ' || grantee, table_schema, table_name || ': ' || string_agg(privilege_type, ', ')
from information_schema.role_table_grants
where table_schema = 'public' and grantee in ('anon', 'authenticated')
group by grantee, table_schema, table_name

union all
-- 4. Views in public (they can bypass RLS unless created with security_invoker)
select 'view in public', schemaname, viewname from pg_views where schemaname = 'public'

union all
-- 5. Functions in public that anon or authenticated can call (RPC), especially SECURITY DEFINER ones
select case when p.prosecdef then 'SECURITY DEFINER function callable by API' else 'function callable by API' end,
       n.nspname, p.proname
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and not exists (select 1 from pg_depend d where d.objid = p.oid and d.deptype = 'e') -- skip extension functions
  and (has_function_privilege('anon', p.oid, 'execute') or has_function_privilege('authenticated', p.oid, 'execute'))

union all
-- 6. Storage: public buckets and storage policies (this project stores no files)
select 'public storage bucket', 'storage', name from storage.buckets where public
union all
select 'storage policy', schemaname, tablename || ' / ' || policyname from pg_policies where schemaname = 'storage';

-- 7. Summary of the two form tables: expect rls = true, forced = true, policies = 0
select c.relname as table_name, c.relrowsecurity as rls, c.relforcerowsecurity as forced,
       (select count(*) from pg_policies p where p.schemaname = 'public' and p.tablename = c.relname) as policies
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relname in ('contact_submissions', 'newsletter_signups');
