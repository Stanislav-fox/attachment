TABLE_STANISLAV


ID  STATUS_ID NAME  IS_ACTIVE CREATE_DATE UPDATE_DATE CREATE_USER UPDATE_USER  


TABLE_STANISLAV_HIST
    
TABLE_STANISLAV_ID STATUS_ID NAME IS_ACTIVE, SYSTEM_ACTION_ID, CREATE_DATE, UPDATE_DATE, CREATE_USER, UPDATE_USER



create or replace package body PKG_TABLE_STANISLAV is

  /*
  1. Создание записи с формированием истории
  2. Редактирование записи с формированием истории
  3. Удаление записи с формированием истории
  4. Создание истории
  5. Получение списка записей
  6. Получение конкретной записи по Id
  7. Получение списка истории по записи
  */

/* 1. Создание записи с формированием истории  */






procedure table_stanislav_delete(in_id   in table_stanislav.id%type,
                                 in_username in table_stanislav.update_user%type,
                                  err_code      out varchar2,
                                  msg           out varchar2) is
in_system_action_id number := -213;
v_table_stanislav  table_stanislav%rowtype; 
BEGIN
  select * into v_table_stanislav          
  from  table_stanislav 
  where id = in_id;
  delete from table_stanislav where id = in_id;
  
                  stanislav_hist_create(in_id   => in_id,
                                        in_status_id   =>  v_table_stanislav.status_id,
                                        in_name   =>v_table_stanislav.name,
                                        in_is_active  => v_table_stanislav.is_active,
                                        in_system_action_id => in_system_action_id,
                                        in_username  => in_username,
                                        err_code  => err_code,
                                        msg  => err_code);                                  
    COMMIT;
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;
END;




procedure  get_table_stanislav_list(out_list  out  sys_refcursor,
                                  err_code      out varchar2,
                                  msg           out varchar2) is
BEGIN
open out_list for
select c.ID,
c.NAME,
case c.IS_ACTIVE
             when 1 then
              'Да'
             when 0 then
              'Нет'
           end is_active,
to_char(c.CREATE_DATE, 'yyyy-mm-dd') create_date_f,
to_char(c.UPDATE_DATE, 'yyyy-mm-dd') update_date_f,
c.CREATE_USER,
c.UPDATE_USER
from table_stanislav c
order by id;
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;

end;




procedure  get_table_stanislav_hist_list(out_list  out  sys_refcursor,
                                  err_code      out varchar2,
                                  msg           out varchar2) is
BEGIN
open out_list for
select c.TABLE_STANISLAV_ID,
c.NAME,
case c.IS_ACTIVE
             when 1 then
              'Да'
             when 0 then
              'Нет'
           end is_active,
to_char(c.CREATE_DATE, 'yyyy-mm-dd') create_date_f,
c.CREATE_USER
from table_stanislav_hist c
order by TABLE_STANISLAV_ID;
   err_code:= 0;
   msg:= 'OK';
  EXCEPTION
    when others then
        err_code:= sqlcode;
        msg:= sqlerrm;

end;






procedure stanislav_hist_create(in_id   in  table_stanislav_hist.table_stanislav_id%type,
                                in_status_id in  table_stanislav_hist.status_id%type,
                                in_name  in  table_stanislav_hist.name%type,
                                in_is_active in table_stanislav_hist.is_active%type,
                                in_system_action_id  in table_stanislav_hist.system_action_id%type,
                                in_username  in table_stanislav_hist.create_user%type,
                                err_code      out varchar2,
                                msg           out varchar2)
IS
BEGIN INSERT INTO table_stanislav_hist(
    table_stanislav_id, status_id , name, is_active, system_action_id, create_date, create_user)
VALUES(in_id, in_status_id, in_name, in_is_active,  in_system_action_id,  sysdate, in_username);
 commit;
    err_code := 0;
    msg      := 'OK';
  exception
    when others then
      err_code := sqlcode;
      msg      := sqlerrm;
end;



end PKG_TABLE_STANISLAV;









#gps.terranet.kz  
adv_98 =
  (DESCRIPTION =
    (ADDRESS_LIST =
      (ADDRESS = (PROTOCOL = TCP)(HOST = 192.168.200.20)(PORT = 1521))
    )
    (CONNECT_DATA =
      (SID = orcl)
    )
  )