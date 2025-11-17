<template>
    <q-page class="q-pa-md">
  <q-table
    :rows="rows"
    :columns="cols" 
    row-key="id" 
    flat bordered dense 
    style="height: 180px"
    v-model:pagination="pagination" 
    :rows-per-page-options="[0]" hide-bottom
  >
    <!-- <template v-slot:header="props">
        <q-tr :props="props">
          <q-th
            v-for="col in props.cols"
            :key="col.name"
            :props="props"
            class="myOwn"
          >
            <div v-if="col.name=='rank' || col.name=='parentaccount' || col.name=='lastpurchasedate' || col.name=='name'" class="column" style="height: 80px">
                <div class="singleCol">
                    {{ col.label }}
                </div>
            </div>
            <div v-else class="column" style="height: 80px">
                <div class="col">
                    col-2
                </div>
                <div class="col">
                    {{ col.label }}
                </div>
            </div>
          </q-th>
        </q-tr>
    </template> -->
    <template v-slot:header="props">
        <q-tr>
          <q-th></q-th>
          <q-th></q-th>
          <q-th></q-th>
          <q-th colspan="2">BRU Bottles (SP+SD)</q-th>
          <q-th>Last Purchase Date</q-th>
          <q-th colspan="7">R6M Market Bottles and Share</q-th>
          <q-th colspan="2">R6M VEN/JAY Bottles</q-th>
        </q-tr>
        <q-tr :props="props">
          <q-th v-for="col in props.cols" :key="col.name" :props="props" >
            {{ col.label }}
          </q-th>
        </q-tr>
      </template>  


</q-table>
  </q-page>
</template>


<script setup>
// import { computed } from 'vue';


const rows = [
  {
    rank: 1,
    name: "NORTHWEST CANCER CENTER",
    parentaccount: "NORTHWEST HEALTH SYSTEM",
    r6m: 177,
    pr6m: 43,
    lastpurchasedate: "2015-10-13",
    cbtki_total: 213,
    bru_share: 42,
    cal_share: 5,
    imb_share: 2,
    bru_bottles_sha: 91,
    cal_bottles: 122,
    imb_bottles: 5,
    jay_bottles: 6,
    ven_bottles: 75
  },
  {
    rank: 2,
    name: "ILLINOIS CANCER CARE",
    parentaccount: "ILLINOIS HEALTH NETWORK",
    r6m: 127,
    pr6m: -3,
    lastpurchasedate: "2015-10-13",
    cbtki_total: 336,
    bru_share: 25,
    cal_share: 4,
    imb_share: 2,
    bru_bottles_sha: 70,
    cal_bottles: 90,
    imb_bottles: 5,
    jay_bottles: 0,
    ven_bottles: 68
  },
  {
    rank: 3,
    name: "AFFILIATED ONCOLOGISTS",
    parentaccount: "AFFILIATED HEALTH GROUP",
    r6m: 85,
    pr6m: 20,
    lastpurchasedate: "2015-10-13",
    cbtki_total: 2222,
    bru_share: 37,
    cal_share: 3,
    imb_share: 2,
    bru_bottles_sha: 56,
    cal_bottles: 73,
    imb_bottles: 5,
    jay_bottles: 0,
    ven_bottles: 68
  },
  {
    rank: 4,
    name: "UNIVERSITY OF CHICAGO HOSPITALS",
    parentaccount: "UCH MEDICAL SYSTEM",
    r6m: 34.4,
    pr6m: 17,
    lastpurchasedate: "2015-10-13",
    cbtki_total: 125,
    bru_share: 37,
    cal_share: 3,
    imb_share: 2,
    bru_bottles_sha: 70,
    cal_bottles: 90,
    imb_bottles: 5,
    jay_bottles: 0,
    ven_bottles: 68
  }
]
const cols = [
  {
    name: "rank",
    align: "center",
    label: "Rank By Selection",
    field: "rank",
    sortable: true
  },
  {
    name: "name",
    align: "left",
    label: "Account Name",
    field: "name",
    sortable: true
  },
  {
    name: "parentaccount",
    align: "left",
    label: "Primary Affiliated Parent Account",
    field: "parentaccount",
    sortable: true
  },
  {
    name: "r6m",
    align: "center",
    label: "R6M",
    field: "r6m",
    sortable: true
  },
  {
    name: "pr6m",
    align: "center",
    label: "PR6M Diff(%)",
    field: "pr6m",
    format: val => `${val}%`,
    sortable: true
  },
  {
    name: "lastpurchasedate",
    align: "center",
    label: "Last Purchase Date",
    field: "lastpurchasedate",
    sortable: true
  },

  {
    name: "cbtki_total",
    align: "center",
    label: "cBTKi Total",
    field: "cbtki_total",
    sortable: true
  },
  {
    name: "bru_share",
    align: "center",
    label: "BRU Share",
    field: "bru_share",
    sortable: true,
    format: val => `${val}%`
  },
  {
    name: "cal_share",
    align: "center",
    label: "CAL Share",
    field: "cal_share",
    sortable: true,
    format: val => `${val}%`
  },
  {
    name: "imb_share",
    align: "center",
    label: "IMB Share",
    field: "imb_share",
    sortable: true,
    format: val => `${val}%`
  },
  {
    name: "bru_bottles_sha",
    align: "center",
    label: "BRU Bottles (SHA)",
    field: "bru_bottles_sha",
    sortable: true
  },
  {
    name: "cal_bottles",
    align: "center",
    label: "CAL Bottles",
    field: "cal_bottles",
    sortable: true
  },
  {
    name: "imb_bottles",
    align: "center",
    label: "IMB Bottles",
    field: "imb_bottles",
    sortable: true
  },
  {
    name: "jay_bottles",
    align: "center",
    label: "JAY Bottles",
    field: "jay_bottles",
    sortable: true
  },
  {
    name: "ven_bottles",
    align: "center",
    label: "VEN Bottles",
    field: "ven_bottles",
    sortable: true
  }
]

// const activeCols= computed(()=>{
//     return cols.filter(col => col.name !== 'rank' && col.name !== 'name' && col.name !== 'parentaccount' && col.name !== 'lastpurchasedate');
// })
</script>


<style lang="sass">
.q-table thead th
  border-right: 1px solid #ccc
  background-color: #00b4ff

.q-table tbody td
  border-right: 1px solid #ccc
</style>
