
create table SYSTEM_USER
(
  id                        NUMBER not null,
  system_role_id            NUMBER not null,
  username                  VARCHAR2(255) not null,
  password                  VARCHAR2(255) not null,
  last_name                 VARCHAR2(255) not null,
  first_name                VARCHAR2(255) not null,
  email                     VARCHAR2(255),
  block_date                DATE,
  incorrect_login_attempt   NUMBER default 0 not null,
  immediate_change_password NUMBER default 0 not null,
  change_password_date      DATE,
  create_date               DATE not null,
  update_date               DATE not null,
  create_user               VARCHAR2(30) not null,
  update_user               VARCHAR2(30) not null,
  phone_work                VARCHAR2(20) not null,
  phone_mobile              VARCHAR2(20) not null,
  filial_id                 NUMBER,
  ad_username               VARCHAR2(255)
)
tablespace ISB
  pctfree 10
  initrans 1
  maxtrans 255
  storage
  (
    initial 64K
    next 1M
    minextents 1
    maxextents unlimited
  );
-- Add comments to the table 
comment on table SYSTEM_USER
  is 'Пользователь системы';
-- Add comments to the columns 
comment on column SYSTEM_USER.id
  is 'ID';
comment on column SYSTEM_USER.system_role_id
  is 'ID';
comment on column SYSTEM_USER.username
  is 'Логин';
comment on column SYSTEM_USER.password
  is 'Пароль';
comment on column SYSTEM_USER.last_name
  is 'Фамилия';
comment on column SYSTEM_USER.first_name
  is 'Имя';
comment on column SYSTEM_USER.email
  is 'Email';
comment on column SYSTEM_USER.block_date
  is 'Дата блокировки';
comment on column SYSTEM_USER.incorrect_login_attempt
  is 'Количество неверных попыток набора пароля';
comment on column SYSTEM_USER.immediate_change_password
  is 'Немедленная смена пароля';
comment on column SYSTEM_USER.change_password_date
  is 'Дата изменения пароля';
comment on column SYSTEM_USER.phone_work
  is 'Рабочий телефон';
comment on column SYSTEM_USER.phone_mobile
  is 'Мобильный телефон';
comment on column SYSTEM_USER.ad_username
  is 'Логин Active Directory';
-- Create/Recreate indexes 
create unique index UQ_SYSTEM_USER on SYSTEM_USER (USERNAME)
  tablespace ISB
  pctfree 10
  initrans 2
  maxtrans 255
  storage
  (
    initial 64K
    next 1M
    minextents 1
    maxextents unlimited
  );
-- Create/Recreate primary, unique and foreign key constraints 
alter table SYSTEM_USER
  add constraint PK_SYSTEM_USER primary key (ID)
  using index 
  tablespace ISB
  pctfree 10
  initrans 2
  maxtrans 255
  storage
  (
    initial 64K
    next 1M
    minextents 1
    maxextents unlimited
  );
-- Create/Recreate check constraints 
alter table SYSTEM_USER
  add constraint CH_IMMEDIATE_CHANGE_PASSWORD
  check (IMMEDIATE_CHANGE_PASSWORD IN (0, 1));







create or replace package body PKG_SYSTEM_USER

AS

function md5( input varchar2 ) return sys.dbms_obfuscation_toolkit.varchar2_checksum as
    begin
    return sys.dbms_obfuscation_toolkit.md5( input_string => input );
    end md5;



procedure system_user_get_list(out_list out sys_refcursor, err_code out varchar2, msg out varchar2)
AS
BEGIN
open out_list for 
select *  from system_user
order by id;
    err_code := '0';
    msg      := 'OK';
exception
    when others then
      err_code := SQLCODE;
      msg      := SQLERRM;
      rollback;

end;




procedure system_user_create(


          in_username in system_user.username%type,
          in_password in system_user.password%type,
          in_last_name in system_user.last_name%type,
          in_first_name in system_user.first_name%type,
          in_email in system_user.email%type,
   --     in_incorrect_login_attempt in system_user.incorrect_login_attempt%type,
   --     in_immediate_change_password in system_user.immediate_change_password%type,
   --     in_change_password_date in system_user.change_password_date%type,
          in_system_user in system_user.username%type,
          in_phone_work in system_user.phone_work%type,
          in_phone_mobile in system_user.phone_mobile%type,
   --     in_filial_id in system_user.filial_id%type,
          err_code out varchar2, msg out varchar2)
AS

check_sum varchar2(2000);
new_id    number(38);
sys_role number(38);


BEGIN

    check_sum := md5(in_password);
    new_id := seq_sys_users.nextval;
    sys_role := 00001;

    insert into student.system_user
    (ID, SYSTEM_ROLE_ID,
    USERNAME, PASSWORD, LAST_NAME,
    FIRST_NAME, EMAIL,-- INCORRECT_LOGIN_ATTEMPT, 
   -- IMMEDIATE_CHANGE_PASSWORD,
   -- CHANGE_PASSWORD_DATE,
    CREATE_DATE, UPDATE_DATE,
    CREATE_USER,UPDATE_USER, PHONE_WORK, PHONE_MOBILE, 
    --FILIAL_ID, 
    AD_USERNAME)
    values (new_id, sys_role,
    in_username, check_sum,
    in_last_name, in_first_name,
    in_email,-- in_incorrect_login_attempt, 
    -- in_immediate_change_password,
    -- in_change_password_date, 
    sysdate, sysdate,
    in_username, in_username, in_phone_work, in_phone_mobile,
    -- in_filial_id, 
    in_system_user);
    err_code := '0';
    msg      := 'OK';
exception
    when others then
      err_code := SQLCODE;
      msg      := SQLERRM;
      rollback;
    COMMIT;
END;




procedure system_user_update(
          in_id in system_user.id%type,
          in_password in system_user.password%type,
          in_username in system_user.username%type,
          in_last_name in system_user.last_name%type,
          in_first_name in system_user.first_name%type,
          in_email in system_user.email%type,
          in_system_user in system_user.username%type,
          in_phone_work in system_user.phone_work%type,
          in_phone_mobile in system_user.phone_mobile%type,
          in_filial_id in system_user.filial_id%type,
          err_code out varchar2, msg out varchar2)
AS

check_sum varchar2(2000);


BEGIN

  check_sum := md5(in_password);

  update system_user
    set
    username  = in_username,
    password = check_sum,
    last_name = in_last_name,
    first_name = in_first_name,
    email = in_email,
    change_password_date = sysdate,
    update_date = sysdate,
    update_user  = in_system_user,
    phone_work = in_phone_work,
    phone_mobile = in_phone_mobile,
    filial_id = in_filial_id,
    ad_username = in_system_user
    where id = in_id;
   
  exception
    when others then
      err_code := sqlcode;
      msg      := sqlerrm;
      rollback;
      COMMIT;
  end;


procedure system_user_check(

          in_username in out system_user.username%type,
          in_password in  system_user.password%type,
          out_username out system_user.username%type,
          out_id out system_user.id%type,
          out_role out system_user.system_role_id%type,
          err_code out varchar2, 
          msg out varchar2)
AS
rn_ps varchar2(255);
check_sum varchar2(255);
--check_sum varchar2(255);
cur sys_refcursor;
cur2 sys_refcursor;
cur3 sys_refcursor;

BEGIN

BEGIN

out_username := in_username;

open cur for
select password
from system_user
where username = out_username;

open cur2 for
select id
from system_user
where username = out_username;


open cur3 for
select system_role_id
from system_user
where username = out_username;


EXCEPTION
    when no_data_found then
    err_code := '-20001';
    msg      := 'Нет данных';
    return;
END;

BEGIN

check_sum := md5(in_password);


fetch cur into rn_ps;
close cur;

fetch cur2 into out_id;
close cur2;


fetch cur3 into out_role;
close cur3;

IF rn_ps = check_sum then
err_code := '0';
msg := 'ok';
ELSE
err_code := '1';
msg      := 'incorrect password';
END IF;
EXCEPTION
  when others then
    err_code := sqlcode;
    msg      := sqlerrm;
END;

END;



procedure system_user_by_id(

          in_id in out system_user.id%type,
          out_list out sys_refcursor,
          err_code out varchar2, 
          msg out varchar2) is

  begin
    open out_list for
      select id, username
        from system_user s
       where s.ID = in_id;
    err_code := '0';
    msg      := 'OK';
  exception
    when no_data_found then
      err_code := '-20001';
      msg      := 'Нет данных';
    when others then
      err_code := sqlcode;
      msg      := sqlerrm;
  end;



END PKG_SYSTEM_USER;