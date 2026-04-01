


procedure service_template_create( in_name in isb.service_template.name%type,
                                     in_name_official              in isb.service_template.name_official%type,
                                     in_is_active                  in isb.service_template.is_active%type,
                                     in_system_user                in system_user.username%type,
                                     out_id                        out isb.service_template.id%type,
                                     err_code                  out varchar2,
                                     msg                       out varchar2) is


    v_service_template_id number := 0;
    in_system_action_id number := -211;
  begin
    insert into isb.service_template
      (id,
       name,
       name_official,
       is_active,
       create_date,
       update_date,
       create_user,
       update_user)
    values
      (seq_service_template.nextval,
       in_name,
       in_name_official,
       in_is_active,
       sysdate,
       sysdate,
       in_system_user,
       in_system_user)
    returning id into v_service_template_id;

    service_template_create_hist(in_service_template_id       => v_service_template_id,
                                  in_name                       => in_name,
                                  in_name_official              => in_name_official,
                                  in_is_active                  => in_is_active,
                                  in_system_user                => in_system_user,
                                  in_system_action_id           => in_system_action_id,
                                  err_code                  => err_code,
                                  msg                       => msg);
    out_id := v_service_template_id;
    commit;
  exception
    when others then
      err_code := sqlcode;
      msg      := sqlerrm;
  end;




  procedure service_template_update(in_id                         in isb.service_template.id%type,
                                     in_name                      in isb.service_template.name%type,
                                     in_name_official             in isb.service_template.name_official%type,
                                     in_is_active                 in isb.service_template.is_active%type,
                                     in_system_user               in system_user.username%type,
                                     err_code                 out varchar2,
                                     msg                      out varchar2) is
                                     
  in_system_action_id number := -212;                                   

  begin
    update isb.service_template
       set 
           name                       = in_name,
           name_official              = in_name_official,
           is_active                  = in_is_active,
           update_date                = sysdate,
           update_user                = in_system_user
     where id = in_id;

    service_template_create_hist(in_service_template_id       => in_id,
                                  in_name                       => in_name,
                                  in_name_official              => in_name_official,
                                  in_is_active                  => in_is_active,
                                  in_system_user                => in_system_user,
                                  in_system_action_id           => in_system_action_id,
                                  err_code                  => err_code,
                                  msg                       => msg);
    commit;
  exception
    when others then
      err_code := sqlcode;
      msg      := sqlerrm;
  end;




  procedure service_template_delete(in_id               in isb.service_template.id%type,
                                     in_system_user      in system_user.username%type,
                                     err_code        out varchar2,
                                     msg             out varchar2) is

    in_system_action_id number := -213; 
    v_service_template isb.service_template%rowtype;
  begin
    select *
      into v_service_template
      from isb.service_template
     where id = in_id;
    delete from isb.service_template where id = in_id;



    service_template_create_hist(in_service_template_id       => in_id,
                                  in_name                       => v_service_template.name,
                                  in_name_official              => v_service_template.name_official,
                                  in_is_active                  => v_service_template.is_active,
                                  in_system_user                => in_system_user,
                                  in_system_action_id           => in_system_action_id,
                                  err_code                  => err_code,
                                  msg                       => msg);
    commit;
  exception
    when others then
      err_code := sqlcode;
      msg      := sqlerrm;
  end;





  procedure service_template_create_hist( in_service_template_id        in isb.service_template_hist.service_template_id%type,
                                          in_name                       in isb.service_template_hist.name%type,
                                          in_name_official              in isb.service_template_hist.name_official%type,
                                          in_is_active                  in isb.service_template_hist.is_active%type,
                                          in_system_user                in system_user.username%type,
                                          in_system_action_id           in number,
                                          err_code                  out varchar2,
                                          msg                       out varchar2) is

  begin
    insert into isb.service_template_hist
      (service_template_id,
       name,
       name_official,
       is_active,
       create_date,
       create_user,
       system_action_id)
    values
      (in_service_template_id,
       in_name,
       in_name_official,
       in_is_active,
       sysdate,
       in_system_user,
       in_system_action_id);
    err_code := 0;
    msg      := 'OK';
  exception
    when others then
      err_code := sqlcode;
      msg      := sqlerrm;
  end;





  procedure get_service_template_list(out_list out sys_refcursor, err_code out varchar2, msg out varchar2)
AS
BEGIN
open out_list for
select c.ID,
c.NAME,
c.NAME_OFFICIAL,
case c.is_active
             when 1 then
              'Да'
             when 0 then
              'Нет'
           end is_active,

to_char(c.CREATE_DATE, 'yyyy-mm-dd') create_date_f,
to_char(c.UPDATE_DATE, 'yyyy-mm-dd') update_date_f,
c.CREATE_USER,
c.UPDATE_USER
from isb.service_template c
order by id;
    err_code := '0';
    msg      := 'OK';
exception
    when others then
      err_code := SQLCODE;
      msg      := SQLERRM;
      rollback;

end;





 procedure get_service_template_hist(out_list out sys_refcursor, err_code out varchar2, msg out varchar2)
AS
BEGIN
open out_list for
select c.SERVICE_TEMPLATE_ID,
c.NAME,
c.NAME_OFFICIAL,
case c.IS_ACTIVE
             when 1 then
              'Да'
             when 0 then
              'Нет'
           end IS_ACTIVE,

to_char(c.CREATE_DATE, 'yyyy-mm-dd') create_date_f,
c.CREATE_USER,
c.System_Action_Id
from isb.service_template_hist c
order by SERVICE_TEMPLATE_ID;
    err_code := '0';
    msg      := 'OK';
exception
    when others then
      err_code := SQLCODE;
      msg      := SQLERRM;
      rollback;

end;



 

procedure service_template_hist_by_id(in_id in number,
                                        err_code out varchar2,
                                        msg      out varchar2,
                                        out_list  out sys_refcursor) is

  begin
    open out_list for
      select s.SERVICE_TEMPLATE_ID,
             s.NAME,
             s.NAME_OFFICIAL,
      case s.IS_ACTIVE
             when 1 then
              'Да'
             when 0 then
              'Нет'
           end IS_ACTIVE,
to_char(s.CREATE_DATE, 'yyyy-mm-dd') create_date_f,
             s.CREATE_USER,
             s.SYSTEM_ACTION_ID
        from isb.service_template_hist s
       where s.SERVICE_TEMPLATE_ID = in_id;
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




end PKG_SERVICE_TEMPLATE;




Создание -211  Редактирование -212  Удаление -213








end PKG_SERVICE_TEMPLATE;







                                                   Управление 	




ID  Наименование   Официальное наименование  Признак активности  Дата создания  Дата изменения  Пользователь-создатель 






                                                   История изменений


Назад к списку button





ID   Наименование    Официальное наименование    Признак активности    Дата создания   Пользователь создатель   Действие
                                                                                                             Добавить
                                                                                                             Редактировать 










Добавить



                  Наименование : *	
                  Официальное наименование : *	
                  Признак активности : 	


Добавить Отмена