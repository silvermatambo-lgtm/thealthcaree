-- Already applied to Supabase project lvooxyzuahgphimdygrh.
-- Restrict account creation to the one authorised administrator address.
create or replace function public.thealthcare_restrict_auth_signup()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if lower(coalesce(new.email, '')) <> 'info@t-healthcare.co.za' then
    raise exception 'This portal is restricted to the authorised T-Healthcare administrator account.';
  end if;
  if new.email_confirmed_at is not null then
    raise exception 'Email confirmation must be enabled before administrator registration.';
  end if;
  return new;
end;
$$;
drop trigger if exists t_healthcare_restrict_signup on auth.users;
create trigger t_healthcare_restrict_signup before insert on auth.users
for each row execute function public.thealthcare_restrict_auth_signup();

create or replace function public.thealthcare_assign_admin_after_verification()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if lower(coalesce(new.email, '')) = 'info@t-healthcare.co.za'
     and old.email_confirmed_at is null and new.email_confirmed_at is not null then
    update auth.users set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
      || jsonb_build_object('role', 'admin') where id = new.id;
  end if;
  return new;
end;
$$;
drop trigger if exists t_healthcare_assign_admin_role on auth.users;
create trigger t_healthcare_assign_admin_role after update of email_confirmed_at on auth.users
for each row execute function public.thealthcare_assign_admin_after_verification();
revoke all on function public.thealthcare_restrict_auth_signup() from public, anon, authenticated;
revoke all on function public.thealthcare_assign_admin_after_verification() from public, anon, authenticated;
