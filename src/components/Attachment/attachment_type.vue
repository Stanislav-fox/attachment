<template>
 <div>
   <br><br><br><br><br>
        <router-link :to="{ name: 'Attachment_type_create' }"> 
      <button class='btn text-body border'><font-awesome-icon icon="plus"></font-awesome-icon> </button>
        </router-link>

        <br><br><br><br><br>
      <table width="1500" align="center"  style="width: 1500;" class="table table-bordered table-condensed  table-hover"  cellspacing="0">
      <thead>
        <tr class="color-header2">
        <th width="100" style="max-width: 100;">
          Управление
          </th>
          <th v-for="key in columns" 
              @click="sortBy(key)"
             :class="{ active: sortKey == key }">
          <!--     {{ key | capitalize }} --> 
            <div v-if="key =='ID'">
            ID
           </div>
            <div v-if="key =='MS_SEGMENT_GROUP_ID'">
            Сегмент групп ID
           </div>
            <div v-if="key =='NAME'">
            Наименование
           </div>
            <div v-if="key =='PREFIX'">
            Префикс
           </div>
            <div v-if="key =='MAX_SIZE'">
            Кол-во
           </div>
            <div v-if="key =='IS_REQUIRED'">
            Необходимый
           </div>
            <div v-if="key =='DESCRIPTION'">
            Описание
           </div>
           <div v-if="key =='CREATE_DATE_F'">
            Дата создания
           </div>
           <div v-if="key =='UPDATE_DATE_F'">
           Дата изменения 
           </div>
            <div v-if="key =='CREATE_USER'">
           Пользователь-создатель 
           </div>
           <div v-if="key =='UPDATE_USER'">
           Пользователь-редактор
           </div>
          <span class="arrow" :class="sortOrders[key] > 0 ? 'asc' : 'dsc'">
          </span>
          </th>

        </tr>
      </thead>
      <tbody>
        <tr v-for="rows in filtered">
            <td>
                <div class="btn-group btn-group-sm " role="group" aria-label="Basic example">
                  <router-link :to="{ name: 'Attachment_type_edit', query: rows.ID}">
                  <button type="button" class="btn text-info border"> 
                  <font-awesome-icon icon="edit"></font-awesome-icon> 
                  </button>
                </router-link>
                <router-link :to="{ name: 'Attachment_type_delete', query: rows.ID }">
                  <button type="button" class="btn text-info border"> 
                    <font-awesome-icon icon="trash"></font-awesome-icon> 
                    </button>
                </router-link>
                <router-link :to="{ path: `/attachment_type/history/${rows.ID}`,  query: rows.ID}">
                    <button type="button" class="btn text-info border">
                      <font-awesome-icon icon="eye"></font-awesome-icon>  
                    </button>
                    </router-link>
              </div> 
            </td>
            <td>
            {{rows.ID}}
              </td>
            <td>
            {{ rows.MS_SEGMENT_GROUP_ID }}
            </td>
            <td>
              <router-link :to="{ path: `/attachment_type/${rows.ID}/detail`, query: rows.ID  }">
            {{rows.NAME}}
              </router-link>
              </td>
              <td>
            {{rows.PREFIX}}
              </td>
             <td>
            {{rows.MAX_SIZE}}
              </td>
               <td>
            {{rows.IS_REQUIRED}}
              </td>
              <td>
            {{rows.DESCRIPTION}}
              </td>
              <td>
            {{rows.CREATE_DATE_F}}
              </td>
                <td>
            {{rows.UPDATE_DATE_F}}
              </td>
               <td>
            {{rows.CREATE_USER}}
              </td>
              <td>
            {{rows.UPDATE_USER}}
              </td>
        </tr>
      </tbody>
    </table>
     </div>
</template>


<script>
export default {
    props: {
    data: Array,
    columns: Array,
    filterKey: String
  },
  data: function () {
    var sortOrders = {}
    this.columns.forEach(function (key) {
      sortOrders[key] = 1
    })
    return {
      sortKey: '',
      sortOrders: sortOrders
    }
  },
  computed: {
    filtered: function () {
      var sortKey = this.sortKey
      var filterKey = this.filterKey && this.filterKey.toLowerCase()
      var order = this.sortOrders[sortKey] || 1
      var data = this.data
      if (filterKey) {
        data = data.filter(function (row) {
          return Object.keys(row).some(function (key) {
            return String(row[key]).toLowerCase().indexOf(filterKey) > -1
          })
        })
      }
      if (sortKey) {
        data = data.slice().sort(function (a, b) {
          a = a[sortKey]
          b = b[sortKey]
          return (a === b ? 0 : a > b ? 1 : -1) * order
        })
      }
      return data
    }
  },
  filters: {
    capitalize: function (str) {
      return str.charAt(0).toUpperCase() + str.slice(1)
    }
  },
  methods: {
    sortBy: function (key) {
      console.log(key)
      this.sortKey = key
      console.log(this.sortOrders)
      this.sortOrders[key] = this.sortOrders[key] * -1
    }
  }
}
</script>


<style scoped>



thead {
  background-color: #F0F8FF;
}

td {
  min-width: 60px;
  padding: 10px 20px;
}

th.active {
  color: #000000;
}

th.active .arrow {
  opacity: 1;
}

.arrow {
  display: inline-block;
  vertical-align: middle;
  width: 0;
  height: 0;
  margin-left: 5px;
  opacity: 0.66;
}

.arrow.asc {
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-bottom: 4px solid #000000;
}

.arrow.dsc {
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 4px solid #000000;
}

</style>