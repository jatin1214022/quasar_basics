<!-- <template>
  <q-page class="q-pa-md">
    <h4 class="q-mb-md">Multi-Level Expandable Table</h4>

    <q-table
      flat
      bordered
      dense
      :rows="rows"
      :columns="columns"
      row-key="id"
      hide-bottom
    >
      <template v-slot:body="props">
        <q-tr :props="props">
          <q-td>
            <q-icon
              :name="expandedRows.includes(props.row.id) ? 'remove' : 'add'"
              @click="toggleRow(props.row.id)"
              class="cursor-pointer"
            />
            {{ props.row.region }}
          </q-td>
          <q-td>{{ props.row.sales }}</q-td>
          <q-td>{{ props.row.profit }}</q-td>
          <q-td>{{ props.row.customers }}</q-td>
        </q-tr>
        <template v-if="expandedRows.includes(props.row.id)">
          <template v-for="detail in props.row.details" :key="detail.id">
            <q-tr class="bg-grey-2">
              <q-td>
                <q-icon
                  :name="isSubExpanded(props.row.id, detail.id) ? 'remove' : 'add'"
                  @click="toggleSubrow(props.row.id, detail.id)"
                  class="cursor-pointer"
                />
                {{ detail.name }}
              </q-td>
              <q-td>{{ detail.sales }}</q-td>
              <q-td>{{ detail.profit }}</q-td>
              <q-td>{{ detail.customers }}</q-td>
            </q-tr>
            <template v-if="isSubExpanded(props.row.id, detail.id)">
              <q-tr
                v-for="subdetail in detail.subdetails"
                :key="subdetail.id"
                class="bg-grey-3"
              >
                <q-td>{{ subdetail.name }}</q-td>
                <q-td>{{ subdetail.sales }}</q-td>
                <q-td>{{ subdetail.profit }}</q-td>
                <q-td>{{ subdetail.customers }}</q-td>
              </q-tr>
            </template>
          </template>
        </template>
      </template>
    </q-table>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const columns = [
  { name: 'region', label: 'Region / Tier', field: 'region', align: 'left' },
  { name: 'sales', label: 'Sales ($)', field: 'sales', align: 'right' },
  { name: 'profit', label: 'Profit ($)', field: 'profit', align: 'right' },
  { name: 'customers', label: 'Customers', field: 'customers', align: 'right' }
]

const rows = ref([
  {
    id: 1,
    region: 'North',
    sales: 120000,
    profit: 30000,
    customers: 800,
    details: [
      {
        id: '1a',
        name: 'Sub-Tier A',
        sales: 40000,
        profit: 10000,
        customers: 300,
        subdetails: [
          { id: '1a1', name: 'Sub-Sub A1', sales: 20000, profit: 5000, customers: 150 },
          { id: '1a2', name: 'Sub-Sub A2', sales: 20000, profit: 5000, customers: 150 }
        ]
      },
      {
        id: '1b',
        name: 'Sub-Tier B',
        sales: 80000,
        profit: 20000,
        customers: 500,
        subdetails: []
      }
    ]
  },
  {
    id: 2,
    region: 'South',
    sales: 95000,
    profit: 22000,
    customers: 700,
    details: [
      {
        id: '2a',
        name: 'Sub-Tier C',
        sales: 95000,
        profit: 22000,
        customers: 700,
        subdetails: []
      }
    ]
  }
])

const expandedRows = ref([])
const expandedSubrows = ref({})

function toggleRow(id) {
  const index = expandedRows.value.indexOf(id)
  if (index === -1) expandedRows.value.push(id)
  else expandedRows.value.splice(index, 1)
}

function toggleSubrow(rowId, subId) {
  if (!expandedSubrows.value[rowId]) {
    expandedSubrows.value[rowId] = [subId]
  } else {
    const index = expandedSubrows.value[rowId].indexOf(subId)
    if (index === -1) expandedSubrows.value[rowId].push(subId)
    else expandedSubrows.value[rowId].splice(index, 1)
  }
}

function isSubExpanded(rowId, subId) {
  return expandedSubrows.value[rowId]?.includes(subId)
}
</script>



<style lang="sass">
.q-table thead th
  border-right: 1px solid #ccc
  background-color: #00b4ff
.q-table tbody td
  border-right: 1px solid #ccc
</style> -->


<template>
  <q-page class="q-pa-md">
    <q-table :rows="visibleRows" :columns="columns" row-key="id" flat bordered dense style="height: 142px"
      v-model:pagination="pagination" :rows-per-page-options="[0]" hide-bottom :sort-method="onSort">
       <template v-slot:header="props">
        <q-tr :props="props">
          <q-th
            v-for="col in props.cols"
            :key="col.name"
            :props="props"
            class="text-italic text-purple"
          >
            {{ col.label }}
          </q-th>
        </q-tr>
      </template>
      <template v-slot:body="props">
        <q-tr :props="props" :class="rowClass(props.row)">
          <q-td>
            <div class="row items-center">
              <q-icon v-if="props.row.level !== 'Doctor'" :name="props.row.expanded ? 'remove' : 'add'"
                class="cursor-pointer q-mr-sm" @click="toggleRow(props.row)" />
              <span>{{ props.row.level }}</span>
            </div>
          </q-td>
          <q-td>{{ props.row.id }}</q-td>
          <q-td>{{ props.row.name }}</q-td>
        </q-tr>
      </template>
    </q-table>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'



const allRows = ref([
  // New York
  { "id": "c1", "level": "City", "name": "New York", "parentId": null, "levelNum": 0, "expanded": false },
  { "id": "h1-1", "level": "Hospital", "name": "New York Hospital 1", "parentId": "c1", "levelNum": 1, "expanded": false },
  { "id": "d1-1-1", "level": "Doctor", "name": "Dr. New York 1-1", "parentId": "h1-1", "levelNum": 2 },
  { "id": "d1-1-2", "level": "Doctor", "name": "Dr. New York 1-2", "parentId": "h1-1", "levelNum": 2 },
  { "id": "d1-1-3", "level": "Doctor", "name": "Dr. New York 1-3", "parentId": "h1-1", "levelNum": 2 },
  { "id": "d1-1-4", "level": "Doctor", "name": "Dr. New York 1-4", "parentId": "h1-1", "levelNum": 2 },
  { "id": "h1-2", "level": "Hospital", "name": "New York Hospital 2", "parentId": "c1", "levelNum": 1, "expanded": false },
  { "id": "d1-2-1", "level": "Doctor", "name": "Dr. New York 2-1", "parentId": "h1-2", "levelNum": 2 },
  { "id": "d1-2-2", "level": "Doctor", "name": "Dr. New York 2-2", "parentId": "h1-2", "levelNum": 2 },
  { "id": "d1-2-3", "level": "Doctor", "name": "Dr. New York 2-3", "parentId": "h1-2", "levelNum": 2 },
  { "id": "d1-2-4", "level": "Doctor", "name": "Dr. New York 2-4", "parentId": "h1-2", "levelNum": 2 },
  { "id": "h1-3", "level": "Hospital", "name": "New York Hospital 3", "parentId": "c1", "levelNum": 1, "expanded": false },
  { "id": "d1-3-1", "level": "Doctor", "name": "Dr. New York 3-1", "parentId": "h1-3", "levelNum": 2 },
  { "id": "d1-3-2", "level": "Doctor", "name": "Dr. New York 3-2", "parentId": "h1-3", "levelNum": 2 },
  { "id": "d1-3-3", "level": "Doctor", "name": "Dr. New York 3-3", "parentId": "h1-3", "levelNum": 2 },
  { "id": "d1-3-4", "level": "Doctor", "name": "Dr. New York 3-4", "parentId": "h1-3", "levelNum": 2 },
  { "id": "h1-4", "level": "Hospital", "name": "New York Hospital 4", "parentId": "c1", "levelNum": 1, "expanded": false },
  { "id": "d1-4-1", "level": "Doctor", "name": "Dr. New York 4-1", "parentId": "h1-4", "levelNum": 2 },
  { "id": "d1-4-2", "level": "Doctor", "name": "Dr. New York 4-2", "parentId": "h1-4", "levelNum": 2 },
  { "id": "d1-4-3", "level": "Doctor", "name": "Dr. New York 4-3", "parentId": "h1-4", "levelNum": 2 },
  { "id": "d1-4-4", "level": "Doctor", "name": "Dr. New York 4-4", "parentId": "h1-4", "levelNum": 2 },

  // Los Angeles
  { "id": "c2", "level": "City", "name": "Los Angeles", "parentId": null, "levelNum": 0, "expanded": false },
  { "id": "h2-1", "level": "Hospital", "name": "Los Angeles Hospital 1", "parentId": "c2", "levelNum": 1, "expanded": false },
  { "id": "d2-1-1", "level": "Doctor", "name": "Dr. Los Angeles 1-1", "parentId": "h2-1", "levelNum": 2 },
  { "id": "d2-1-2", "level": "Doctor", "name": "Dr. Los Angeles 1-2", "parentId": "h2-1", "levelNum": 2 },
  { "id": "d2-1-3", "level": "Doctor", "name": "Dr. Los Angeles 1-3", "parentId": "h2-1", "levelNum": 2 },
  { "id": "d2-1-4", "level": "Doctor", "name": "Dr. Los Angeles 1-4", "parentId": "h2-1", "levelNum": 2 },
  { "id": "h2-2", "level": "Hospital", "name": "Los Angeles Hospital 2", "parentId": "c2", "levelNum": 1, "expanded": false },
  { "id": "d2-2-1", "level": "Doctor", "name": "Dr. Los Angeles 2-1", "parentId": "h2-2", "levelNum": 2 },
  { "id": "d2-2-2", "level": "Doctor", "name": "Dr. Los Angeles 2-2", "parentId": "h2-2", "levelNum": 2 },
  { "id": "d2-2-3", "level": "Doctor", "name": "Dr. Los Angeles 2-3", "parentId": "h2-2", "levelNum": 2 },
  { "id": "d2-2-4", "level": "Doctor", "name": "Dr. Los Angeles 2-4", "parentId": "h2-2", "levelNum": 2 },
  { "id": "h2-3", "level": "Hospital", "name": "Los Angeles Hospital 3", "parentId": "c2", "levelNum": 1, "expanded": false },
  { "id": "d2-3-1", "level": "Doctor", "name": "Dr. Los Angeles 3-1", "parentId": "h2-3", "levelNum": 2 },
  { "id": "d2-3-2", "level": "Doctor", "name": "Dr. Los Angeles 3-2", "parentId": "h2-3", "levelNum": 2 },
  { "id": "d2-3-3", "level": "Doctor", "name": "Dr. Los Angeles 3-3", "parentId": "h2-3", "levelNum": 2 },
  { "id": "d2-3-4", "level": "Doctor", "name": "Dr. Los Angeles 3-4", "parentId": "h2-3", "levelNum": 2 },
  { "id": "h2-4", "level": "Hospital", "name": "Los Angeles Hospital 4", "parentId": "c2", "levelNum": 1, "expanded": false },
  { "id": "d2-4-1", "level": "Doctor", "name": "Dr. Los Angeles 4-1", "parentId": "h2-4", "levelNum": 2 },
  { "id": "d2-4-2", "level": "Doctor", "name": "Dr. Los Angeles 4-2", "parentId": "h2-4", "levelNum": 2 },
  { "id": "d2-4-3", "level": "Doctor", "name": "Dr. Los Angeles 4-3", "parentId": "h2-4", "levelNum": 2 },
  { "id": "d2-4-4", "level": "Doctor", "name": "Dr. Los Angeles 4-4", "parentId": "h2-4", "levelNum": 2 },

  // Chicago
  { "id": "c3", "level": "City", "name": "Chicago", "parentId": null, "levelNum": 0, "expanded": false },
  { "id": "h3-1", "level": "Hospital", "name": "Chicago Hospital 1", "parentId": "c3", "levelNum": 1, "expanded": false },
  { "id": "d3-1-1", "level": "Doctor", "name": "Dr. Chicago 1-1", "parentId": "h3-1", "levelNum": 2 },
  { "id": "d3-1-2", "level": "Doctor", "name": "Dr. Chicago 1-2", "parentId": "h3-1", "levelNum": 2 },
  { "id": "d3-1-3", "level": "Doctor", "name": "Dr. Chicago 1-3", "parentId": "h3-1", "levelNum": 2 },
  { "id": "d3-1-4", "level": "Doctor", "name": "Dr. Chicago 1-4", "parentId": "h3-1", "levelNum": 2 },
  { "id": "h3-2", "level": "Hospital", "name": "Chicago Hospital 2", "parentId": "c3", "levelNum": 1, "expanded": false },
  { "id": "d3-2-1", "level": "Doctor", "name": "Dr. Chicago 2-1", "parentId": "h3-2", "levelNum": 2 },
  { "id": "d3-2-2", "level": "Doctor", "name": "Dr. Chicago 2-2", "parentId": "h3-2", "levelNum": 2 },
  { "id": "d3-2-3", "level": "Doctor", "name": "Dr. Chicago 2-3", "parentId": "h3-2", "levelNum": 2 },
  { "id": "d3-2-4", "level": "Doctor", "name": "Dr. Chicago 2-4", "parentId": "h3-2", "levelNum": 2 },
  { "id": "h3-3", "level": "Hospital", "name": "Chicago Hospital 3", "parentId": "c3", "levelNum": 1, "expanded": false },
  { "id": "d3-3-1", "level": "Doctor", "name": "Dr. Chicago 3-1", "parentId": "h3-3", "levelNum": 2 },
  { "id": "d3-3-2", "level": "Doctor", "name": "Dr. Chicago 3-2", "parentId": "h3-3", "levelNum": 2 },
  { "id": "d3-3-3", "level": "Doctor", "name": "Dr. Chicago 3-3", "parentId": "h3-3", "levelNum": 2 },
  { "id": "d3-3-4", "level": "Doctor", "name": "Dr. Chicago 3-4", "parentId": "h3-3", "levelNum": 2 },
  { "id": "h3-4", "level": "Hospital", "name": "Chicago Hospital 4", "parentId": "c3", "levelNum": 1, "expanded": false },
  { "id": "d3-4-1", "level": "Doctor", "name": "Dr. Chicago 4-1", "parentId": "h3-4", "levelNum": 2 },
  { "id": "d3-4-2", "level": "Doctor", "name": "Dr. Chicago 4-2", "parentId": "h3-4", "levelNum": 2 },
  { "id": "d3-4-3", "level": "Doctor", "name": "Dr. Chicago 4-3", "parentId": "h3-4", "levelNum": 2 },
  { "id": "d3-4-4", "level": "Doctor", "name": "Dr. Chicago 4-4", "parentId": "h3-4", "levelNum": 2 },

  // Houston
  { "id": "c4", "level": "City", "name": "Houston", "parentId": null, "levelNum": 0, "expanded": false },
  { "id": "h4-1", "level": "Hospital", "name": "Houston Hospital 1", "parentId": "c4", "levelNum": 1, "expanded": false },
  { "id": "d4-1-1", "level": "Doctor", "name": "Dr. Houston 1-1", "parentId": "h4-1", "levelNum": 2 },
  { "id": "d4-1-2", "level": "Doctor", "name": "Dr. Houston 1-2", "parentId": "h4-1", "levelNum": 2 },
  { "id": "d4-1-3", "level": "Doctor", "name": "Dr. Houston 1-3", "parentId": "h4-1", "levelNum": 2 },
  { "id": "d4-1-4", "level": "Doctor", "name": "Dr. Houston 1-4", "parentId": "h4-1", "levelNum": 2 },
  { "id": "h4-2", "level": "Hospital", "name": "Houston Hospital 2", "parentId": "c4", "levelNum": 1, "expanded": false },
  { "id": "d4-2-1", "level": "Doctor", "name": "Dr. Houston 2-1", "parentId": "h4-2", "levelNum": 2 },
  { "id": "d4-2-2", "level": "Doctor", "name": "Dr. Houston 2-2", "parentId": "h4-2", "levelNum": 2 },
  { "id": "d4-2-3", "level": "Doctor", "name": "Dr. Houston 2-3", "parentId": "h4-2", "levelNum": 2 },
  { "id": "d4-2-4", "level": "Doctor", "name": "Dr. Houston 2-4", "parentId": "h4-2", "levelNum": 2 },
  { "id": "h4-3", "level": "Hospital", "name": "Houston Hospital 3", "parentId": "c4", "levelNum": 1, "expanded": false },
  { "id": "d4-3-1", "level": "Doctor", "name": "Dr. Houston 3-1", "parentId": "h4-3", "levelNum": 2 },
  { "id": "d4-3-2", "level": "Doctor", "name": "Dr. Houston 3-2", "parentId": "h4-3", "levelNum": 2 },
  { "id": "d4-3-3", "level": "Doctor", "name": "Dr. Houston 3-3", "parentId": "h4-3", "levelNum": 2 },
  { "id": "d4-3-4", "level": "Doctor", "name": "Dr. Houston 3-4", "parentId": "h4-3", "levelNum": 2 },
  { "id": "h4-4", "level": "Hospital", "name": "Houston Hospital 4", "parentId": "c4", "levelNum": 1, "expanded": false },
  { "id": "d4-4-1", "level": "Doctor", "name": "Dr. Houston 4-1", "parentId": "h4-4", "levelNum": 2 },
  { "id": "d4-4-2", "level": "Doctor", "name": "Dr. Houston 4-2", "parentId": "h4-4", "levelNum": 2 },
  { "id": "d4-4-3", "level": "Doctor", "name": "Dr. Houston 4-3", "parentId": "h4-4", "levelNum": 2 },
  { "id": "d4-4-4", "level": "Doctor", "name": "Dr. Houston 4-4", "parentId": "h4-4", "levelNum": 2 }
])



const columns = [
  { name: 'level', label: 'Level', field: 'level', align: 'left' },
  { name: 'id', label: 'ID', field: 'id', align: 'left' },
  {
    name: 'name',
    label: 'Name',
    field: 'name',
    align: 'left',
    sortable: true
  }
]


const pagination = ref({ page: 1, rowsPerPage: 0 });

const sortState = ref({
  column: 'name',
  direction: 'asc' // or 'desc'
})

// function randomFunction(col) {
//   console.log('Column clicked:', col);
// }

function onSort({ rows, sortBy, descending }) {

  console.log(rows, 'Sorting by:', sortBy, 'Descending:', descending);
  sortState.value.column = sortBy
  sortState.value.direction = descending ? 'desc' : 'asc'
  
}


const visibleRows = computed(() => {
  const { column, direction } = sortState.value

  const map = new Map()
  const roots = []

 
  for (const row of allRows.value) {
    map.set(row.id, { node: row, children: [] })
  }
  for (const row of allRows.value) {
    const entry = map.get(row.id)
    if (row.parentId) {
      const parent = map.get(row.parentId)
      if (parent) parent.children.push(entry)
    } else {
      roots.push(entry)
    }
  }

  
  function sortChildren(entries) {
    entries.sort((a, b) => {
      const valA = a.node[column] || ''
      const valB = b.node[column] || ''
      return direction === 'asc'
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA)
    })
    for (const entry of entries) {
      sortChildren(entry.children)
    }
  }
  sortChildren(roots)

  
  const result = []
  function flatten(entry) {
    result.push(entry.node)
    if (entry.node.expanded) {
      for (const child of entry.children) {
        flatten(child)
      }
    }
  }
  for (const root of roots) {
    flatten(root)
  }

  return result
})


function toggleRow(row) {
  row.expanded = !row.expanded
}

function rowClass(row) {
  if (row.level === 'Hospital') return 'bg-grey-2'
  if (row.level === 'Doctor') return 'bg-grey-3'
  return ''
}
</script>


<style lang="sass">
.q-table thead th
  border-right: 1px solid #ccc
  background-color: #00b4ff

.q-table tbody td
  border-right: 1px solid #ccc

.bg-grey-2
  background-color: #00a3e0

.bg-grey-3
  background-color: #b3e6f5
</style>
