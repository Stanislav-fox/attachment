ID                                         
ATTACHMENT_TYPE_ID                                                  
APPLICATION_ID
CREATE_DATE
UPDATE_DATE
CREATE_USER
UPDATE_USER



ATTACHMENT_TYPE_APP_REL_hist


ATTACHMENT_TYPE_ID
APPLICATION_ID 
SYSTEM_ACTION_ID
CREATE_DATE
CREATE_USER


CREATE TABLE ATTACHMENT_TYPE_APP_REL_hist_test(
ATTACHMENT_TYPE_ID  number not null,
APPLICATION_ID  number not null,
SYSTEM_ACTION_ID number not null,
CREATE_DATE date not null,
CREATE_USER varchar2(30) not null);





CREATE TABLE APPLICATION_TEST(
ID   number not null
NAME nvarchar2(100) not null,
CODE varchar2(20) not null,
DESCRIPTION nvarchar2(2000) null);



CREATE TABLE ATTACHMENT_TYPE_APP_REL_TEST(
ID number not null, 
ATTACHMENT_TYPE_ID  number not null,
APPLICATION_ID number not null,                  
Create_Date date not null,                         
Update_date date not null,                         
Create_user varchar2(30) not null,                 
Update_user varchar2(30) not null);





create or replace package body PKG_ATTACHMENT_APP_REL_TEST is


procedure attachment_type_app_rel_create(
                                    in_ATTACHMENT_TYPE_ID     in ATTACHMENT_TYPE_APP_REL_TEST.ATTACHMENT_TYPE_ID%type,
                                    in_APPLICATION_ID         in ATTACHMENT_TYPE_APP_REL_TEST.APPLICATION_ID%type,
                                    in_username                in system_user.username%type,
                                    err_code                  out varchar2,
                                    msg                       out varchar2) is                                                                                              
    V_ATTACHMENT_TYPE_ID number := 0;  
    in_system_action_id number := -211;
  begin
    insert into ATTACHMENT_TYPE_APP_REL_TEST
      (ID,
       ATTACHMENT_TYPE_ID,
       APPLICATION_ID ,
       create_date,
       update_date,
       create_user,
       update_user)
    values
      (SEQ_ATTACHMENT_TYPE_APP_TEST.Nextval,
      in_ATTACHMENT_TYPE_ID,
      in_APPLICATION_ID,
      sysdate,
      sysdate,
      in_username,
      in_username)
      returning id into V_ATTACHMENT_TYPE_ID;
  COMMIT; 
          
  
           attachment_app_create_hist( IN_ATTACHMENT_TYPE_ID    => V_ATTACHMENT_TYPE_ID,
                                       IN_Application_Id         => in_APPLICATION_ID,
                                       IN_System_Action_Id       => in_system_action_id,
                                       in_username               => in_username,
                                       err_code                  => err_code,
                                       msg                       => msg);
  
  exception
    when others then
      err_code := sqlcode;
      msg      := sqlerrm;
  end;





procedure  attachment_type_test_update(in_id                     in ATTACHMENT_TYPE_APP_REL_TEST.ID%type,
                                       in_ATTACHMENT_TYPE_ID     in ATTACHMENT_TYPE_APP_REL_TEST.ATTACHMENT_TYPE_ID%type,
                                       in_APPLICATION_ID         in ATTACHMENT_TYPE_APP_REL_TEST.APPLICATION_ID%type,
                                       in_username               in system_user.username%type,
                                       err_code                  out varchar2,
                                       msg                       out varchar2) is
in_system_action_id number := -212;                                  
BEGIN
  update ATTACHMENT_TYPE_APP_REL_TEST
  set
         ATTACHMENT_TYPE_ID = in_ATTACHMENT_TYPE_ID,
         APPLICATION_ID     = in_APPLICATION_ID,
         update_date  = sysdate,
         update_user  =  in_username
         where id = in_id;
         
         COMMIT;
         
         
              attachment_app_create_hist( IN_ATTACHMENT_TYPE_ID    => in_ATTACHMENT_TYPE_ID,
                                       IN_Application_Id         => in_APPLICATION_ID,
                                       IN_System_Action_Id       => in_system_action_id,
                                       in_username               => in_username,
                                       err_code                  => err_code,
                                       msg                       => msg);
         
         
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;
END;






procedure attachment_type_test_delete(in_id   in ATTACHMENT_TYPE_APP_REL_TEST.ID%type,
                                  in_username in system_user.username%type,
                                  err_code      out varchar2,
                                  msg           out varchar2) is
in_system_action_id number := -213;
v_attachment_type_app_test ATTACHMENT_TYPE_APP_REL_TEST%rowtype; 
BEGIN
  delete from ATTACHMENT_TYPE_APP_REL_TEST where ATTACHMENT_TYPE_ID = in_id;
  
   attachment_app_create_hist( IN_ATTACHMENT_TYPE_ID    => in_id,
                                       IN_Application_Id         => v_attachment_type_app_test.application_id,
                                       IN_System_Action_Id       => in_system_action_id,
                                       in_username               => in_username,
                                       err_code                  => err_code,
                                       msg                       => msg);
                                    
   COMMIT;
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;
END;






procedure  get_attachment_type_app_list(out_list  out  sys_refcursor,
                                  err_code      out varchar2,
                                  msg           out varchar2) IS
BEGIN
open out_list for
select c.ID,
c.ATTACHMENT_TYPE_ID,
c.APPLICATION_ID,
to_char(c.CREATE_DATE, 'yyyy-mm-dd') create_date_f,
to_char(c.UPDATE_DATE, 'yyyy-mm-dd') update_date_f,
c.CREATE_USER,
c.UPDATE_USER
from ATTACHMENT_TYPE_APP_REL_TEST c
order by id;
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;

end;




procedure attachment_app_create_hist( IN_ATTACHMENT_TYPE_ID    in ATTACHMENT_TYPE_APP_hist_test.Attachment_Type_Id%type,
                                       IN_Application_Id            in ATTACHMENT_TYPE_APP_hist_test.Application_Id%type,
                                       IN_System_Action_Id          in number,
                                       in_username                  in  system_user.username%type,
                                       err_code                  out varchar2,
                                       msg                       out varchar2) is

  begin
    insert into ATTACHMENT_TYPE_APP_hist_test
      (ATTACHMENT_TYPE_ID,
       Application_Id,
       System_Action_Id,
       CREATE_DATE,
       CREATE_USER)
    values
      (IN_ATTACHMENT_TYPE_ID,
       IN_Application_Id ,
       IN_System_Action_Id,
       sysdate,
       in_username);
       COMMIT;
    err_code := 0;
    msg      := 'OK';
  exception
    when others then
      err_code := sqlcode;
      msg      := sqlerrm;
  end;




procedure  get_attachment_app_hist_list(out_list  out  sys_refcursor,
                                  err_code      out varchar2,
                                  msg           out varchar2) IS
BEGIN
open out_list for
select c.ATTACHMENT_TYPE_ID,
case c.Application_Id
             when -2 then
              'CRM'
             when 10 then
              'ACP'
           end Application_Id,
c.System_Action_Id,
to_char(c.CREATE_DATE, 'yyyy-mm-dd') create_date_f,
c.CREATE_USER
from ATTACHMENT_TYPE_APP_hist_test c
order by ATTACHMENT_TYPE_ID;
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;

end;




procedure  get_attachment_app_hist_by_id(in_id in attachment_type_app_hist_test.attachment_type_id%type,
                                  out_list  out  sys_refcursor,
                                  err_code      out varchar2,
                                  msg           out varchar2) IS
BEGIN
open out_list for
select c.ATTACHMENT_TYPE_ID,
case c.Application_Id
             when -2 then
              'CRM'
             when 10 then
              'ACP'
           end Application_Id,
c.System_Action_Id,
to_char(c.CREATE_DATE, 'yyyy-mm-dd') create_date_f,
c.CREATE_USER
from ATTACHMENT_TYPE_APP_hist_test c
where c.ATTACHMENT_TYPE_ID = in_id
order by c.ATTACHMENT_TYPE_ID;
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;

end;

end PKG_ATTACHMENT_APP_REL_TEST;