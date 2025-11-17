<template>
  <div class="q-pa-md">
    <q-btn label="View List Page" color="primary" :to="{ name: 'listpage' }" />

    <q-table 
      class="my-sticky-header-column-table" 
      style="height: 300px" 
      flat bordered dense 
      :rows="rows"
      :columns="columns" 
      row-key="id" 
      v-model:pagination="pagination" 
      v-model:expanded="expanded"
      :rows-per-page-options="[0]" 
      hide-bottom
      >
      <template v-slot:body="props">
        <!-- Main row -->
        <q-tr :props="props">
          <q-td 
            v-for="col in props.cols" 
            :key="col.name" 
            :props="props"
          >
            <template v-if="col.name === 'tier'">
              <div style="display: flex; align-items: center; justify-content: between; gap: 8px;">
              <div v-if="props.row.details && props.row.details.length">
                <q-btn size="sm" color="black" round dense @click="toggleExpand(props.key)"
                  :icon="expanded.includes(props.key) ? 'remove' : 'add'" />
              </div>
              <span>{{ props.row.tier }}</span></div>
            </template>
            <template v-else>
              {{ col.value }}
            </template>
          </q-td>
        </q-tr>

        <!-- Expanded rows -->
        <template v-if="expanded.includes(props.key)">
          <q-tr v-for="detail in props.row.details" :key="detail.id" class="bg-grey-2 text-grey-9">
            <q-td v-for="col in props.cols" :key="col.name" :style="{ textAlign: col.align || 'left', padding: '4px' }">
              <div v-if="['orgs', 'accounts', 'hcps', 'productsales'].includes(col.name)" class="bar-cell">
                <div class="bar-track">
                  <div class="bar-fill" :style="{ width: getContributionPercent(detail, props.row, col.name) + '%' }">
                  </div>
                </div>
                <div class="bar-label">
                  {{ detail[col.field] ?? detail[col.name] ?? '' }}
                </div>
              </div>

              <div v-else>
                {{ detail[col.field] ?? detail[col.name] ?? '' }}
              </div>
            </q-td>

          </q-tr>
        </template>



      </template>
    </q-table>
  </div>
</template>

<script>
import { ref, computed } from "vue";

const columns = [
  { name: "tier", label: "Tier", align: "center", field: (row) => row.tier },
  { name: "orgs", label: "#orgs", align: "center", field: "orgs" },
  { name: "accounts", label: "# Accounts", align: "center", field: "accounts" },
  { name: "hcps", label: "# HCPs", align: "center", field: "hcps" },
  { name: "productsales", label: "Product Sales", align: "center", field: "productsales" },
  { name: "potential", label: "% Potential", align: "center", field: "potential" },
  { name: "productasales", label: "% Product A Sales", align: "center", field: "productasales" },
  { name: "productbsales", label: "% Product B Sales", align: "center", field: "productbsales" },
  { name: "diagnosedpatients", label: "% Diagnosed Patients", align: "center", field: "diagnosedpatients" },
  { name: "treatedpatients", label: "% Treated Patients", align: "center", field: "treatedpatients" }
];

const rawRows = ref([
  {
    id: 1,
    tier: "HIGH",
    orgs: 31,
    accounts: 1436,
    hcps: 9026,
    productsales: 722727,
    potential: 28,
    productasales: 28,
    productbsales: 28,
    diagnosedpatients: 28,
    treatedpatients: 28,
    details: [
      { id: "h1", tier: "Sub‑Tier A", orgs: 7, accounts: 400, hcps: 3000, productsales: 200000, potential: 7, productasales: 6, productbsales: 8, diagnosedpatients: 9, treatedpatients: 6 },
      { id: "h2", tier: "Sub‑Tier B", orgs: 13, accounts: 536, hcps: 3626, productsales: 272727, potential: 13, productasales: 12, productbsales: 10, diagnosedpatients: 10, treatedpatients: 12 },
      { id: "h3", tier: "Sub‑Tier C", orgs: 11, accounts: 500, hcps: 3000, productsales: 250000, potential: 8, productasales: 10, productbsales: 10, diagnosedpatients: 9, treatedpatients: 10 }
    ]
  },
  {
    id: 2,
    tier: "MEDIUM",
    orgs: 102,
    accounts: 1702,
    hcps: 8916,
    productsales: 875219,
    potential: 34,
    productasales: 34,
    productbsales: 34,
    diagnosedpatients: 34,
    treatedpatients: 34,
    details: [
      { id: "m1", tier: "Sub‑Tier A", orgs: 30, accounts: 600, hcps: 3000, productsales: 300000, potential: 10, productasales: 12, productbsales: 10, diagnosedpatients: 12, treatedpatients: 10 },
      { id: "m2", tier: "Sub‑Tier B", orgs: 40, accounts: 702, hcps: 3165, productsales: 273219, potential: 12, productasales: 10, productbsales: 12, diagnosedpatients: 10, treatedpatients: 12 },
      { id: "m3", tier: "Sub‑Tier C", orgs: 32, accounts: 400, hcps: 2000, productsales: 300000, potential: 12, productasales: 12, productbsales: 12, diagnosedpatients: 12, treatedpatients: 12 }
    ]
  },
  {
    id: 3,
    tier: "LOW",
    orgs: 4760,
    accounts: 6405,
    hcps: 12258,
    productsales: 947802,
    potential: 37,
    productasales: 37,
    productbsales: 37,
    diagnosedpatients: 37,
    treatedpatients: 37,
    details: [
      { id: "l1", tier: "Sub‑Tier A", orgs: 200, accounts: 2000, hcps: 4000, productsales: 200000, potential: 12, productasales: 10, productbsales: 12, diagnosedpatients: 12, treatedpatients: 10 },
      { id: "l2", tier: "Sub‑Tier B", orgs: 220, accounts: 2205, hcps: 4258, productsales: 250000, potential: 13, productasales: 15, productbsales: 13, diagnosedpatients: 13, treatedpatients: 15 },
      { id: "l3", tier: "Sub‑Tier C", orgs: 250, accounts: 2200, hcps: 4000, productsales: 200000, potential: 12, productasales: 12, productbsales: 12, diagnosedpatients: 12, treatedpatients: 12 }
    ]
    // no details
  },
  {
    id: 4,
    tier: "-",
    orgs: 0,
    accounts: 0,
    hcps: 0,
    productsales: 0,
    potential: 0,
    productasales: 0,
    productbsales: 0,
    diagnosedpatients: 0,
    treatedpatients: 0
    // no details
  }
]);

const totalsRow = computed(() => {
  const acc = {
    id: "total",
    tier: "Total",
    orgs: 0,
    accounts: 0,
    hcps: 0,
    productsales: 0,
    potential: 0,
    productasales: 0,
    productbsales: 0,
    diagnosedpatients: 0,
    treatedpatients: 0
  };
  for (const r of rawRows.value) {
    acc.orgs += Number(r.orgs) || 0;
    acc.accounts += Number(r.accounts) || 0;
    acc.hcps += Number(r.hcps) || 0;
    acc.productsales += Number(r.productsales) || 0;
    acc.potential += Number(r.potential) || 0;
    acc.productasales += Number(r.productasales) || 0;
    acc.productbsales += Number(r.productbsales) || 0;
    acc.diagnosedpatients += Number(r.diagnosedpatients) || 0;
    acc.treatedpatients += Number(r.treatedpatients) || 0;
  }
  return acc;
});

const rows = computed(() => [...rawRows.value, totalsRow.value]);

const expanded = ref([]);
const pagination = ref({ page: 1, rowsPerPage: 0 });

function toggleExpand(key) {
  const i = expanded.value.indexOf(key);
  if (i > -1) expanded.value.splice(i, 1);
  else expanded.value.push(key);
}


function getContributionPercent(detail, parent, key) {
  const val = Number(detail?.[key]) || 0;
  const total = Number(parent?.[key]) || 1;
  return Math.min((val / total) * 100, 100);
}



export default {
  setup() {
    return {
      columns,
      rows,
      expanded,
      pagination,
      toggleExpand,
      getContributionPercent
    };
  }
};
</script>

<!-- <style lang="sass">
.expand-row
  padding: 6px 4px
  border-bottom: 1px solid rgba(0, 0, 0, 0.06)
  text-align: center
  display: block

.expand-col-td
  vertical-align: top
  background: white

.expand-detail
  display: flex
  flex-direction: row

.expand-cell
  flex: 1
  text-align: center
  padding: 4px


.my-sticky-header-column-table
  /* height or max-height is important */
  height: 300px

  td:first-child
    /* bg color is important for td; just specify one */
    background-color: #00b4ff

  tr th
    position: sticky
    /* higher than z-index for td below */
    z-index: 2
    /* bg color is important; just specify one */
    background: #00b4ff

  /* this will be the loading indicator */
  thead tr:last-child th
    /* height of all previous header rows */
    top: 48px
    /* highest z-index */
    z-index: 3
  thead tr:first-child th
    top: 0
    z-index: 1
  tr:first-child th:first-child
    /* highest z-index */
    z-index: 3

  td:first-child
    z-index: 1

  td:first-child, th:first-child
    position: sticky
    left: 0

  /* prevent scrolling behind sticky top row on focus */
  tbody
    /* height of all previous header rows */
    scroll-margin-top: 48px

  /* make the last row (totals) stick to the bottom */
  tbody tr:last-child
    position: sticky
    bottom: 0
    z-index: 4
    /* give it its own bg so it overlays rows beneath */
    background: #00b4ff

  /* ensure each cell in the sticky last row preserves bg */
  tbody tr:last-child td
    background: #00b4ff

  /* ensure the intersection cell (last row, first column) is on top of both sticks */
  tbody tr:last-child td:first-child
    position: sticky
    left: 0
    z-index: 5
    background-color: #00b4ff
.my-sticky-header-column-table .q-tr td[colspan]
  background: white !important
  border: none !important
</style> -->

<style lang="sass">
.my-sticky-header-column-table
  height: 300px

  td, th
    border: 1px solid rgba(0, 0, 0, 0.12)

  td:first-child, th:first-child
    position: sticky
    left: 0
    background-color: #00b4ff
    z-index: 1

  tr th
    position: sticky
    z-index: 2
    background: #00b4ff

  thead tr:last-child th
    top: 48px
    z-index: 3

  thead tr:first-child th
    top: 0
    z-index: 1

  tr:first-child th:first-child
    z-index: 3

  tbody
    scroll-margin-top: 48px

  tbody tr:last-child
    position: sticky
    bottom: 0
    z-index: 4
    background: #00b4ff

  tbody tr:last-child td
    background: #00b4ff

  tbody tr:last-child td:first-child
    position: sticky
    left: 0
    z-index: 5
    background-color: #00b4ff

.contribution-bar
  height: 6px
  background-color: #e0e0e0
  border-radius: 3px
  overflow: hidden
  position: relative

.bar-fill
  height: 100%
  background-color: #1976d2
  transition: width 0.3s ease
.bar-cell
  display: flex
  align-items: center
  gap: 8px

.bar-track
  flex: 1
  height: 6px
  background-color: #e0e0e0
  border-radius: 3px
  overflow: hidden
  position: relative

.bar-fill
  height: 100%
  background-color: #1976d2
  border-radius: 3px
  transition: width 0.3s ease

.bar-label
  min-width: 32px
  text-align: right
  font-size: 13px
  font-weight: 500
  color: #333

</style>