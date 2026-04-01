<template>
 <div>
      <table width="1800" align="center"  style="width: 1800;" class="table table-bordered table-condensed  table-hover"  cellspacing="0">
      <thead>
        <tr class="color-header2">
          <th v-for="key in columns" 
              @click="sortBy(key)"
             :class="{ active: sortKey == key }">
          <!--     {{ key | capitalize }} --> 
            <div v-if="key =='ID'">
            ID
           </div>
            <div v-if="key =='NAME'">
            Наименование
           </div>
            <div v-if="key =='NAME_OFFICIAL'">
            Официальное наименование 
           </div>
            <div v-if="key =='IS_ACTIVE'">
            Признак активности
           </div>
           <div v-if="key =='CREATE_DATE_F'">
            Дата создания
           </div>
            <div v-if="key =='CREATE_USER'">
           Пользователь-создатель 
           </div>
            <div v-if="key =='SYSTEM_ACTION_ID'">
           Действия 
           </div>
          <span class="arrow" :class="sortOrders[key] > 0 ? 'asc' : 'dsc'">
          </span>
          </th>

        </tr>
      </thead>
      <tbody>
        <tr v-for="rows in filtered">
            <td>
            {{rows.SERVICE_TEMPLATE_ID}}
              </td>
              <td>
            {{rows.NAME}}
              </td>
              <td>
            {{rows.NAME_OFFICIAL}}
              </td>
               <td>
            {{rows.IS_ACTIVE}}
              </td>
              <td>
            {{rows.CREATE_DATE_F}}
              </td>
               <td>
            {{rows.CREATE_USER}}
              </td>
              <td>
            {{rows.SYSTEM_ACTION_ID}}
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
      this.sortKey = key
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