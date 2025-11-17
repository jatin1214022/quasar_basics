import { boot } from 'quasar/wrappers'
import VueECharts from 'vue-echarts'
import * as echarts from 'echarts/core'

import {
  LineChart,
  BarChart
} from 'echarts/charts'

import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  DataZoomComponent
} from 'echarts/components'

import {
  CanvasRenderer
} from 'echarts/renderers'


echarts.use([
  LineChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  CanvasRenderer,
    BarChart,
    DataZoomComponent
])

export default boot(({ app }) => {
  app.component('v-chart', VueECharts)
})
