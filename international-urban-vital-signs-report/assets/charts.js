(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // --- Keyword Cloud ---
  var keywords = [
    { name: 'Smart City Indicators', value: 92 },
    { name: 'AI Governance', value: 88 },
    { name: 'Urban Health', value: 82 },
    { name: 'ESG', value: 78 },
    { name: 'Climate Adaptation', value: 75 },
    { name: 'SDGs', value: 72 },
    { name: 'Digital Twin', value: 65 },
    { name: 'IoT Sensors', value: 62 },
    { name: 'Air Quality', value: 58 },
    { name: 'People-Centred', value: 55 },
    { name: 'Heat-Health', value: 52 },
    { name: 'Green Infrastructure', value: 48 },
    { name: 'Data Governance', value: 45 },
    { name: 'Resilience Planning', value: 42 },
    { name: 'Water Management', value: 40 },
    { name: 'Biodiversity', value: 38 },
    { name: 'Noise Monitoring', value: 35 },
    { name: 'Circular Economy', value: 33 },
    { name: 'Early Warning', value: 50 },
    { name: 'ICT Standards', value: 46 }
  ];
  keywords.sort(function(a, b) { return b.value - a.value; });

  var cloudEl = document.getElementById('keyword-cloud-intl');
  if (cloudEl) {
    keywords.forEach(function(kw) {
      var span = document.createElement('span');
      span.className = 'kw';
      span.textContent = kw.name;
      var size = 0.7 + (kw.value / 100) * 0.6;
      var opacity = 0.5 + (kw.value / 100) * 0.5;
      var colors = [accent, accent2, '#7d3c98', '#c0392b', '#d68910'];
      var ci = Math.floor((kw.value / 100) * colors.length);
      span.style.fontSize = size + 'rem';
      span.style.opacity = opacity;
      span.style.background = colors[Math.min(ci, colors.length - 1)] + '18';
      span.style.color = colors[Math.min(ci, colors.length - 1)];
      span.style.border = '1px solid ' + colors[Math.min(ci, colors.length - 1)] + '40';
      cloudEl.appendChild(span);
    });
  }

  // --- Chart: Keyword Frequency ---
  var chart1 = echarts.init(document.getElementById('chart-keyword-freq-intl'), null, { renderer: 'svg' });
  chart1.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } },
    grid: { left: 110, right: 30, top: 20, bottom: 40 },
    xAxis: { type: 'value', axisLine: { lineStyle: { color: rule } }, splitLine: { lineStyle: { color: rule, type: 'dashed' } }, axisLabel: { color: muted } },
    yAxis: { type: 'category', data: keywords.slice(0, 12).map(function(k) { return k.name; }).reverse(), axisLine: { lineStyle: { color: rule } }, axisLabel: { color: ink, fontSize: 11 } },
    series: [{
      type: 'bar',
      data: keywords.slice(0, 12).map(function(k) { return k.value; }).reverse(),
      itemStyle: {
        color: function(params) {
          var colors = [accent, accent2];
          return params.dataIndex >= 6 ? colors[0] : colors[1];
        },
        borderRadius: [0, 3, 3, 0]
      },
      barMaxWidth: 20,
      label: { show: true, position: 'right', color: muted, fontSize: 11 }
    }]
  });
  window.addEventListener('resize', function() { chart1.resize(); });

  // --- Chart: Trend ---
  var chart2 = echarts.init(document.getElementById('chart-trend-intl'), null, { renderer: 'svg' });
  chart2.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true },
    legend: { data: ['国际组织政策', '欧盟法规', 'ISO/ITU标准'], bottom: 0, textStyle: { color: muted, fontSize: 11 } },
    grid: { left: 50, right: 30, top: 20, bottom: 50 },
    xAxis: { type: 'category', data: ['2024 H1', '2024 H2', '2025 H1', '2025 H2', '2026 H1'], axisLine: { lineStyle: { color: rule } }, axisLabel: { color: muted } },
    yAxis: { type: 'value', name: '数量', axisLine: { lineStyle: { color: rule } }, splitLine: { lineStyle: { color: rule, type: 'dashed' } }, axisLabel: { color: muted } },
    series: [
      { name: '国际组织政策', type: 'line', data: [1, 2, 2, 3, 4], smooth: true, symbol: 'circle', symbolSize: 8, lineStyle: { width: 2, color: accent }, itemStyle: { color: accent }, areaStyle: { color: accent + '15' } },
      { name: '欧盟法规', type: 'line', data: [2, 2, 3, 3, 4], smooth: true, symbol: 'circle', symbolSize: 8, lineStyle: { width: 2, color: '#c0392b' }, itemStyle: { color: '#c0392b' }, areaStyle: { color: '#c0392b15' } },
      { name: 'ISO/ITU标准', type: 'line', data: [3, 3, 4, 4, 5], smooth: true, symbol: 'circle', symbolSize: 8, lineStyle: { width: 2, color: '#7d3c98' }, itemStyle: { color: '#7d3c98' }, areaStyle: { color: '#7d3c9815' } }
    ]
  });
  window.addEventListener('resize', function() { chart2.resize(); });

  // --- Chart: Hotspot Areas ---
  var chart3 = echarts.init(document.getElementById('chart-hotspot-intl'), null, { renderer: 'svg' });
  var hotspotData = [
    { name: 'AI系统合规监管', value: 90 },
    { name: '城市气候-健康监测', value: 85 },
    { name: '城市ESG指标评估', value: 80 },
    { name: '环境质量监测（空气/水/噪音）', value: 78 },
    { name: '智慧城市ICT基础设施', value: 72 },
    { name: '以人为本智慧城市', value: 68 },
    { name: 'SDGs城市KPI评估', value: 65 },
    { name: 'IoT数字神经系统', value: 60 },
    { name: '绿色基础设施', value: 55 },
    { name: '早期预警系统', value: 50 }
  ];
  hotspotData.sort(function(a, b) { return a.value - b.value; });

  chart3.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } },
    grid: { left: 160, right: 50, top: 20, bottom: 40 },
    xAxis: { type: 'value', max: 100, axisLine: { lineStyle: { color: rule } }, splitLine: { lineStyle: { color: rule, type: 'dashed' } }, axisLabel: { color: muted, formatter: '{value}%' } },
    yAxis: { type: 'category', data: hotspotData.map(function(d) { return d.name; }), axisLine: { lineStyle: { color: rule } }, axisLabel: { color: ink, fontSize: 11 } },
    series: [{
      type: 'bar',
      data: hotspotData.map(function(d) { return d.value; }),
      itemStyle: {
        color: function(params) {
          if (params.value >= 80) return accent;
          if (params.value >= 60) return accent2;
          return muted;
        },
        borderRadius: [0, 3, 3, 0]
      },
      barMaxWidth: 18,
      label: { show: true, position: 'right', formatter: '{c}%', color: muted, fontSize: 11 }
    }]
  });
  window.addEventListener('resize', function() { chart3.resize(); });

  // --- Chart: Domestic vs International Comparison (Radar) ---
  var chart4 = echarts.init(document.getElementById('chart-compare'), null, { renderer: 'svg' });
  chart4.setOption({
    animation: false,
    tooltip: { appendToBody: true },
    legend: { data: ['国内（中国）', '国外（国际）'], bottom: 0, textStyle: { color: muted, fontSize: 12 } },
    radar: {
      indicator: [
        { name: '基础设施安全监测', max: 100 },
        { name: 'AI治理与合规', max: 100 },
        { name: '环境质量监测', max: 100 },
        { name: '城市体检/健康评估', max: 100 },
        { name: '数字化转型/智慧城市', max: 100 },
        { name: 'ESG/可持续发展', max: 100 },
        { name: '标准体系建设', max: 100 },
        { name: '气候适应与健康', max: 100 }
      ],
      center: ['50%', '48%'],
      radius: '65%',
      axisName: { color: ink, fontSize: 11 },
      splitArea: { areaStyle: { color: [bg2, 'transparent'] } },
      axisLine: { lineStyle: { color: rule } },
      splitLine: { lineStyle: { color: rule } }
    },
    series: [{
      type: 'radar',
      data: [
        {
          name: '国内（中国）',
          value: [95, 55, 60, 92, 88, 45, 85, 50],
          lineStyle: { color: '#c0392b', width: 2 },
          itemStyle: { color: '#c0392b' },
          areaStyle: { color: '#c0392b20' }
        },
        {
          name: '国外（国际）',
          value: [50, 90, 85, 65, 75, 88, 72, 82],
          lineStyle: { color: accent, width: 2 },
          itemStyle: { color: accent },
          areaStyle: { color: accent + '20' }
        }
      ]
    }]
  });
  window.addEventListener('resize', function() { chart4.resize(); });
})();
