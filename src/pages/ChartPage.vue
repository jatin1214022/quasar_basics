<template>
  <q-page class="q-pa-md">
    <VChart :option="chartOptions" autoresize style="width: 100%; height: 50vh;"
      @legendselectchanged="onLegendChange" />
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import 'echarts'
import VChart from 'vue-echarts'

const chartOptions = ref(null)
let json = null

onMounted(async () => {
  const response = await fetch('/data/patientStack.json')
  json = await response.json()

  const labels = Array.from({ length: json[0].data.length }, (_, i) => `Month ${i + 1}`)

  //   const totals = json[0].data.map((_, i) =>
  //     json.reduce((sum, entry) => sum + Number(entry.data[i]), 0)
  //   )
  const totals = computeTotals(json.map(e => e.legendName))

  const series = json.map(entry => ({
    name: entry.legendName,
    type: 'bar',
    stack: 'total',
    data: entry.data.map((val, i) => ({ value: Number(val), hover: entry.hoverData[i] })),
    itemStyle: { color: entry.colorHex },
    label: {
      show: true,
      position: 'inside',
      color: entry.colorHex = 'black'
    }
  }))

  series.push({
    name: 'Total',
    type: 'bar',
    stack: 'total',
    data: totals,
    itemStyle: { color: 'transparent' },
    label: {
      show: true,
      position: 'inside',
      color: 'black'
    },
    tooltip: { show: false }
  })

  chartOptions.value = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: function (params) {
        let totalPatients = 0
        let lines = []

        params.forEach(p => {
          totalPatients += p.data.value
          lines.push(`${p.marker} ${p.seriesName}: <b>${p.data.hover}%</b>`)
        })

        const monthLabel = params[0].axisValue
        return `${lines.join('<br/>')}<br/>Total Patients: <b>${totalPatients}</b><hr/>${monthLabel}`
      }
    }
    ,
    legend: { data: json.map(e => e.legendName), top: 10, right: 100 },
    xAxis: {
      type: 'category', data: labels,
      // axisLabel: { rotate: 45 , interval:0 }
    },
    yAxis: { type: 'value', name: '# Patients', nameLocation: 'middle' },
    dataZoom: [{
      type: 'slider',
      start: 0,
      end: 12,
      handleIcon: 'circle',
      handleSize: '80%',
      height: 12,
      moveHandleSize: 0,
      dataBackground: {
        lineStyle: {
          color: 'white'
        },
        areaStyle: {
          color: 'white'
        }
      },
      selectedDataBackground: {
        lineStyle: {
          color: 'white'
        },
        areaStyle: {
          color: 'white'
        }
      },
      fillerColor: "rgba(115, 170, 243, 0.4)"
    }],
    series
  }
})
function computeTotals(visibleLegends) {
  return json[0].data.map((_, i) =>
    json.reduce((sum, entry) => {
      return visibleLegends.includes(entry.legendName)
        ? sum + Number(entry.data[i])
        : sum
    }, 0)
  )
}

function onLegendChange(params) {
  const visibleLegends = Object.keys(params.selected).filter(k => params.selected[k])
  const totals = computeTotals(visibleLegends)

  chartOptions.value = {
    ...chartOptions.value,
    series: chartOptions.value.series.map(s =>
      s.name === 'Total' ? { ...s, data: totals } : s
    )
  }
}
</script>