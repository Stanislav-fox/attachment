ISB.ATTACHMENT_TYPE                                 ISB.ATTACHMENT_TYPE_hist


ID number not null                               ATTACHMENT_TYPE_ID                                  
ATTACHMENT_GRP_ID number not null
MS_Segment_group_id number not null 
Name nvarchar2(100) not null                      MS_Segment_group_id
Prefix varchar2(10) not null                      Name
Max_size: number not null                         Prefix
IS_Required number(1) not null                    Max_size
Description nvarchar2(2000) null                  IS_required                                                  Description nvarchar2(2000) null 
Create_Date date not null                         System_action_id
Update_date date not null                         Create_Date
Create_user varchar2(30) not null                 Create_user
Update_user varchar2(30) not null




ATTACHMENT_GRP

ID NUMBER NOT null
ATTACHMENT_BUCKET_ID NUMBER NOT null
NAME NVARCHAR2(100) NOT null
CODE VARCHAR2(20) NOT null
DESCRIPTION NVARCHAR2(2000) null
CREATE_DATE: DATE NOT NULL
UPDATE_DATE DATE NOT NULL
CREATE_USER VARCHAR2(30) NOT NULL
UPDATE_USER VARCHAR2(30) NOT NULL



ALTER TABLE ATTACHMENT_TYPE_HIST_TEST
ADD CONSTRAINT fk_ATTACHMENT_TYPE_ID
   FOREIGN KEY (ATTACHMENT_TYPE_ID)
   REFERENCES ATTACHMENT_TYPE_TEST(ID);


CREATE TABLE ATTACHMENT_TYPE_HIST_TEST(
ATTACHMENT_TYPE_ID  number not null,
MS_SEGMENT_GROUP_ID number not null, 
Name nvarchar2(100) not null,                      
Prefix varchar2(10) not null,                      
Max_size number not null,                         
IS_Required number(1) not null,                    
Description nvarchar2(2000) null,
System_action_id  number not null,                 
Create_Date date not null,                         
Update_date date not null,                         
Create_user varchar2(30) not null,                 
Update_user varchar2(30) not null,
CONSTRAINT fk_ATTACHMENT_TYPE
    FOREIGN KEY (ATTACHMENT_TYPE_ID)
    REFERENCES ATTACHMENT_TYPE_TEST(ID),
CONSTRAINT fk_MS_SEGMENT_GROUP
    FOREIGN KEY (MS_SEGMENT_GROUP_ID)
    REFERENCES MS_SEGMENT_GROUP(ID)); 








create or replace package body PKG_ATTACHMENT_TYPE_TEST is




procedure attachment_type_test_create(
                                    in_MS_Segment_group_id    in ATTACHMENT_TYPE_TEST.MS_Segment_group_id%type,
                                    in_NAME                       in ATTACHMENT_TYPE_TEST.NAME%type,
                                    in_Prefix                     in ATTACHMENT_TYPE_TEST.Prefix%type,
                                    in_Max_size                   in ATTACHMENT_TYPE_TEST.Max_size%type,
                                    in_is_required                in ATTACHMENT_TYPE_TEST.IS_Required%type,
                                    in_description                in ATTACHMENT_TYPE_TEST.Description%type,
                                    in_username                   in system_user.username%type,
                                    in_application_id             in ATTACHMENT_TYPE_APP_REL_TEST.APPLICATION_ID%type,
                                    err_code                  out varchar2,
                                    msg                       out varchar2) is
    V_ATTACHMENT_TYPE_ID number := 0;                                                                                              
    in_system_action_id number := -211;
  begin
    insert into ATTACHMENT_TYPE_TEST
      (ID,
       MS_SEGMENT_GROUP_ID,
       NAME,
       Prefix,
       Max_size,
       IS_Required,
       Description,
       create_date,
       update_date,
       create_user,
       update_user)
    values
      (seq_attachment_type.nextval,
      in_MS_Segment_group_id,
      in_NAME,
      in_Prefix,
      in_Max_size,
      in_is_required,
      in_description,
      sysdate,
      sysdate,
      in_username,
      in_username)
  returning id into V_ATTACHMENT_TYPE_ID;
  COMMIT; 
  
  
  pkg_attachment_app_rel_test.attachment_type_app_rel_create(in_ATTACHMENT_TYPE_ID => V_ATTACHMENT_TYPE_ID,
                                                             in_APPLICATION_ID => in_application_id,
                                                             in_username  => in_username,
                                                             err_code     => err_code,
                                                             msg          => msg);
                      
 
  attachment_type_create_hist( IN_ATTACHMENT_TYPE_ID   => V_ATTACHMENT_TYPE_ID,
                                       IN_MS_Segment_group_id  => in_MS_Segment_group_id,
                                       IN_Name                 => in_NAME,
                                       IN_Prefix               => in_Prefix,
                                       IN_Max_size             => in_Max_size,
                                       IN_IS_required          => in_is_required,
                                       in_Description          => in_description,
                                       in_username             => in_username,
                                       in_system_action_id     => in_system_action_id,
                                       err_code                => err_code,
                                       msg                     => msg);   
                                       
                                       
                                           
      
  exception
    when others then
      err_code := sqlcode;
      msg      := sqlerrm;
  end;




procedure  attachment_type_test_update(in_id         in  ATTACHMENT_TYPE_TEST.id%type,
                                       in_MS_Segment_group_id    in ATTACHMENT_TYPE_TEST.MS_Segment_group_id%type,
                                       in_NAME                       in ATTACHMENT_TYPE_TEST.NAME%type,
                                       in_Prefix                     in ATTACHMENT_TYPE_TEST.Prefix%type,
                                       in_Max_size                   in ATTACHMENT_TYPE_TEST.Max_size%type,
                                       in_is_required                in ATTACHMENT_TYPE_TEST.IS_Required%type,
                                       in_description                in ATTACHMENT_TYPE_TEST.Description%type,
                                       in_username                in system_user.username%type,
                                       err_code                  out varchar2,
                                       msg                       out varchar2) is
in_system_action_id number := -212;                                  
BEGIN
  update ATTACHMENT_TYPE_TEST
  set
         MS_Segment_group_id = in_MS_Segment_group_id ,
         name                = in_name,
         Prefix              = in_Prefix,
         Max_size         = in_Max_size,
         is_required  =   in_is_required,
         description  =   in_description,
         update_date  = sysdate,
         update_user  =  in_username
         where id = in_id;
         
         COMMIT;
         
         attachment_type_create_hist( IN_ATTACHMENT_TYPE_ID   => in_id,
                                       IN_MS_Segment_group_id  => in_MS_Segment_group_id,
                                       IN_Name                 => in_NAME,
                                       IN_Prefix               => in_Prefix,
                                       IN_Max_size             => in_Max_size,
                                       IN_IS_required          => in_is_required,
                                       in_Description          => in_description,
                                       in_username             => in_username,
                                       in_system_action_id     => in_system_action_id,
                                       err_code                => err_code,
                                       msg                     => msg);  
         
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;
END;




procedure attachment_type_test_delete(in_id   in ATTACHMENT_TYPE_TEST.id%type,
                                 in_username in system_user.username%type,
                                  err_code      out varchar2,
                                  msg           out varchar2) is
in_system_action_id number := -213;
v_attachment_type_test attachment_type_test%rowtype; 
BEGIN
  select * into v_attachment_type_test          
  from  attachment_type_test 
  where id = in_id;
  delete from attachment_type_test where id = in_id;
  
                  attachment_type_create_hist( IN_ATTACHMENT_TYPE_ID   => in_id,
                                       IN_MS_Segment_group_id  => v_attachment_type_test.MS_Segment_group_id,
                                       IN_Name                 => v_attachment_type_test.NAME,
                                       IN_Prefix               => v_attachment_type_test.Prefix,
                                       IN_Max_size             => v_attachment_type_test.Max_size,
                                       IN_IS_required          => v_attachment_type_test.is_required,
                                       in_Description          => v_attachment_type_test.description,
                                       in_username             => in_username,
                                       in_system_action_id     => in_system_action_id,
                                       err_code                => err_code,
                                       msg                     => msg);                                   
    COMMIT;
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;
END;




procedure attachment_type_create_hist( IN_ATTACHMENT_TYPE_ID        in ATTACHMENT_TYPE_HIST_TEST.ATTACHMENT_TYPE_ID%type,
                                       IN_MS_Segment_group_id       in ATTACHMENT_TYPE_HIST_TEST.MS_Segment_group_id%type,
                                       IN_Name                      in ATTACHMENT_TYPE_HIST_TEST.Name%type,
                                       IN_Prefix                    in ATTACHMENT_TYPE_HIST_TEST.Prefix%type,
                                       IN_Max_size                  in ATTACHMENT_TYPE_HIST_TEST.Max_size%type,
                                       IN_IS_required               in ATTACHMENT_TYPE_HIST_TEST.IS_required%type,
                                       in_Description               in ATTACHMENT_TYPE_HIST_TEST.Description%type,
                                       in_username             in  system_user.username%type,
                                       in_system_action_id           in number,
                                       err_code                  out varchar2,
                                       msg                       out varchar2) is

  begin
    insert into ATTACHMENT_TYPE_HIST_TEST
      (ATTACHMENT_TYPE_ID,
       MS_Segment_group_id,
       Name,
       Prefix,
       Max_size,
       IS_required,
       Description,
       create_date,
       update_date,
       create_user,
       update_user,
       system_action_id)
    values
      (IN_ATTACHMENT_TYPE_ID,
       IN_MS_Segment_group_id ,
       IN_Name,
       IN_Prefix,
       IN_Max_size,
       IN_IS_required,
       in_Description,
       sysdate,
       sysdate,
       in_username,
       in_username,
       in_system_action_id);
       COMMIT;
    err_code := 0;
    msg      := 'OK';
  exception
    when others then
      err_code := sqlcode;
      msg      := sqlerrm;
  end;






procedure  get_attachment_type_list(out_list  out  sys_refcursor,
                                  err_code      out varchar2,
                                  msg           out varchar2) IS
BEGIN
open out_list for
select c.ID,
c.MS_SEGMENT_GROUP_ID,
c.NAME,
c.Prefix,
c.Max_size,
case c.IS_Required
             when 1 then
              'Да'
             when 0 then
              'Нет'
           end IS_Required,
c.Description,
to_char(c.CREATE_DATE, 'yyyy-mm-dd') create_date_f,
to_char(c.UPDATE_DATE, 'yyyy-mm-dd') update_date_f,
c.CREATE_USER,
c.UPDATE_USER
from ATTACHMENT_TYPE_TEST c
order by id;
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;

end;





procedure  get_attachment_type_hist_list(out_list  out  sys_refcursor,
                                  err_code      out varchar2,
                                  msg           out varchar2) IS
BEGIN
open out_list for
select c.ATTACHMENT_TYPE_ID,
c.MS_SEGMENT_GROUP_ID,
c.NAME,
c.Prefix,
c.Max_size,
case c.IS_Required
             when 1 then
              'Да'
             when 0 then
              'Нет'
           end IS_Required,
c.Description,
to_char(c.CREATE_DATE, 'yyyy-mm-dd') create_date_f,
to_char(c.UPDATE_DATE, 'yyyy-mm-dd') update_date_f,
c.CREATE_USER,
c.UPDATE_USER,
c.system_action_id
from ATTACHMENT_TYPE_HIST_TEST c
order by ATTACHMENT_TYPE_ID;
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;

end;



procedure  get_attachment_type_hist_by_id(in_id  in attachment_type_hist_test.attachment_type_id%type,
                                  out_list  out  sys_refcursor,
                                  err_code      out varchar2,
                                  msg           out varchar2) IS
BEGIN
open out_list for
select c.ATTACHMENT_TYPE_ID,
c.MS_SEGMENT_GROUP_ID,
c.NAME,
c.Prefix,
c.Max_size,
case c.IS_Required
             when 1 then
              'Да'
             when 0 then
              'Нет'
           end IS_Required,
c.Description,
to_char(c.CREATE_DATE, 'yyyy-mm-dd') create_date_f,
to_char(c.UPDATE_DATE, 'yyyy-mm-dd') update_date_f,
c.CREATE_USER,
c.UPDATE_USER,
c.system_action_id
from ATTACHMENT_TYPE_HIST_TEST c
where c.ATTACHMENT_TYPE_ID = in_id;
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;

end;



end PKG_ATTACHMENT_TYPE_TEST;