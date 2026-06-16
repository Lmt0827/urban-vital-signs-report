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
    { name: '城市生命线', value: 95 },
    { name: '城市体检', value: 88 },
    { name: '城市更新', value: 85 },
    { name: '实时监测', value: 78 },
    { name: '动态预警', value: 72 },
    { name: '智慧城市', value: 70 },
    { name: '数字化转型', value: 68 },
    { name: 'CIM平台', value: 60 },
    { name: '数字孪生', value: 58 },
    { name: '物联感知', value: 55 },
    { name: '燃气安全', value: 52 },
    { name: '供水管网', value: 48 },
    { name: '桥梁监测', value: 45 },
    { name: '综合管廊', value: 42 },
    { name: '安全韧性', value: 65 },
    { name: '统计调查', value: 40 },
    { name: '标准体系', value: 62 },
    { name: '指标体系', value: 56 },
    { name: '风险评估', value: 50 },
    { name: '地下管网', value: 46 }
  ];
  keywords.sort(function(a, b) { return b.value - a.value; });

  var cloudEl = document.getElementById('keyword-cloud-domestic');
  if (cloudEl) {
    keywords.forEach(function(kw) {
      var span = document.createElement('span');
      span.className = 'kw';
      span.textContent = kw.name;
      var size = 0.7 + (kw.value / 100) * 0.6;
      var opacity = 0.5 + (kw.value / 100) * 0.5;
      var colors = [accent, accent2, '#27ae60', '#8e44ad', '#e67e22'];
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
  var chart1 = echarts.init(document.getElementById('chart-keyword-freq'), null, { renderer: 'svg' });
  chart1.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } },
    grid: { left: 100, right: 30, top: 20, bottom: 40 },
    xAxis: { type: 'value', axisLine: { lineStyle: { color: rule } }, splitLine: { lineStyle: { color: rule, type: 'dashed' } }, axisLabel: { color: muted } },
    yAxis: { type: 'category', data: keywords.slice(0, 12).map(function(k) { return k.name; }).reverse(), axisLine: { lineStyle: { color: rule } }, axisLabel: { color: ink, fontSize: 12 } },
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
  var chart2 = echarts.init(document.getElementById('chart-trend'), null, { renderer: 'svg' });
  chart2.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true },
    legend: { data: ['国家级政策', '地方政策/标准', '标准规范'], bottom: 0, textStyle: { color: muted, fontSize: 11 } },
    grid: { left: 50, right: 30, top: 20, bottom: 50 },
    xAxis: { type: 'category', data: ['2024 H1', '2024 H2', '2025 H1', '2025 H2', '2026 H1'], axisLine: { lineStyle: { color: rule } }, axisLabel: { color: muted } },
    yAxis: { type: 'value', name: '数量', axisLine: { lineStyle: { color: rule } }, splitLine: { lineStyle: { color: rule, type: 'dashed' } }, axisLabel: { color: muted } },
    series: [
      { name: '国家级政策', type: 'line', data: [2, 3, 3, 4, 5], smooth: true, symbol: 'circle', symbolSize: 8, lineStyle: { width: 2, color: accent }, itemStyle: { color: accent }, areaStyle: { color: accent + '15' } },
      { name: '地方政策/标准', type: 'line', data: [3, 4, 5, 6, 8], smooth: true, symbol: 'circle', symbolSize: 8, lineStyle: { width: 2, color: accent2 }, itemStyle: { color: accent2 }, areaStyle: { color: accent2 + '15' } },
      { name: '标准规范', type: 'line', data: [4, 5, 6, 7, 11], smooth: true, symbol: 'circle', symbolSize: 8, lineStyle: { width: 2, color: '#27ae60' }, itemStyle: { color: '#27ae60' }, areaStyle: { color: '#27ae6015' } }
    ]
  });
  window.addEventListener('resize', function() { chart2.resize(); });

  // --- Chart: Hotspot Areas ---
  var chart3 = echarts.init(document.getElementById('chart-hotspot'), null, { renderer: 'svg' });
  var hotspotData = [
    { name: '燃气管道监测', value: 92 },
    { name: '供水排水监测', value: 85 },
    { name: '桥梁隧道监测', value: 78 },
    { name: '综合管廊监测', value: 70 },
    { name: '城市体检评估', value: 95 },
    { name: 'CIM/数字孪生平台', value: 68 },
    { name: '物联感知网络', value: 75 },
    { name: '城市全域数字化转型', value: 72 },
    { name: '统计调查制度', value: 55 },
    { name: '地下管网更新', value: 65 }
  ];
  hotspotData.sort(function(a, b) { return a.value - b.value; });

  chart3.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } },
    grid: { left: 140, right: 50, top: 20, bottom: 40 },
    xAxis: { type: 'value', max: 100, axisLine: { lineStyle: { color: rule } }, splitLine: { lineStyle: { color: rule, type: 'dashed' } }, axisLabel: { color: muted, formatter: '{value}%' } },
    yAxis: { type: 'category', data: hotspotData.map(function(d) { return d.name; }), axisLine: { lineStyle: { color: rule } }, axisLabel: { color: ink, fontSize: 11 } },
    series: [{
      type: 'bar',
      data: hotspotData.map(function(d) { return d.value; }),
      itemStyle: {
        color: function(params) {
          if (params.value >= 85) return accent;
          if (params.value >= 70) return accent2;
          return muted;
        },
        borderRadius: [0, 3, 3, 0]
      },
      barMaxWidth: 18,
      label: { show: true, position: 'right', formatter: '{c}%', color: muted, fontSize: 11 }
    }]
  });
  window.addEventListener('resize', function() { chart3.resize(); });
})();
