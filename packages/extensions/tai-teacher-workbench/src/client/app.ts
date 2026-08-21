/** Teacher workbench UI — converted from dynamic plugin ui-source.js */
import React from 'react'
import { useState, useEffect, useRef } from 'react'
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import { aiGenerate } from './ai'
import defaultData from './data'

const h = React.createElement

const LESSON_PLANS_KEY = 'tai-teacher-workbench-lesson-plans'

function loadLessonPlans(): Promise<{ plans: any[] }> {
  try {
    const stored = localStorage.getItem(LESSON_PLANS_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed)) return Promise.resolve({ plans: parsed })
    }
  } catch { /* ignore parse errors */ }
  return Promise.resolve({ plans: (defaultData as any).lessonPlans || [] })
}

function saveLessonPlans(plans: any[]): void {
  try {
    localStorage.setItem(LESSON_PLANS_KEY, JSON.stringify(plans))
  } catch { /* ignore storage errors */ }
}

    const cx = function () { return Array.prototype.filter.call(arguments, Boolean).join(' '); };
    const P = (d) => h('path', { d: d, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' });
    const R = (x, y, w, ht, rx) => h('rect', { x: x, y: y, width: w, height: ht, rx: rx || 0, fill: 'none', stroke: 'currentColor', strokeWidth: 2 });
    const C = (cx0, cy0, r) => h('circle', { cx: cx0, cy: cy0, r: r, fill: 'none', stroke: 'currentColor', strokeWidth: 2 });
    const DOT = (cx0, cy0, r) => h('circle', { cx: cx0, cy: cy0, r: r, fill: 'currentColor', stroke: 'none' });

    const ICONS = {
      dashboard: [R(3, 3, 7, 9, 1), R(14, 3, 7, 5, 1), R(14, 12, 7, 9, 1), R(3, 16, 7, 5, 1)],
      chart: [P('M3 3v18h18'), P('M7 14l3-4 3 3 5-6')],
      gauge: [P('M12 3a9 9 0 1 0 9 9'), P('M12 12l4-3'), DOT(12, 12, 2)],
      calendar: [R(3, 5, 18, 16, 2), P('M3 10h18'), P('M8 3v4'), P('M16 3v4')],
      clipboard: [P('M9 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3'), R(9, 3, 6, 4, 1), P('M9 13h6'), P('M9 17h4')],
      cap: [P('M2 9l10-5 10 5-10 5-10-5z'), P('M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5'), P('M22 9v5')],
      book: [P('M4 19.5A2.5 2.5 0 0 1 6.5 17H20'), P('M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z')],
      booktext: [P('M4 19.5A2.5 2.5 0 0 1 6.5 17H20'), P('M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'), P('M9 7h6'), P('M9 11h6')],
      folder: [P('M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z')],
      bookmark: [P('M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z')],
      bulb: [P('M9 18h6'), P('M10 22h4'), P('M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z')],
      bot: [R(4, 8, 16, 12, 3), P('M12 8V4'), DOT(12, 3, 1), P('M8 13h.01'), P('M16 13h.01'), P('M8 17h8')],
      sparkles: [P('M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z'), P('M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z')],
      school: [P('M22 10L12 5 2 10l10 5 10-5z'), P('M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5'), P('M22 10v6')],
      users: [P('M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'), C(9, 7, 4), P('M23 21v-2a4 4 0 0 0-3-3.87'), P('M16 3.13a4 4 0 0 1 0 7.75')],
      check: [P('M20 6L9 17l-5-5')],
      circle: [C(12, 12, 9)],
      checksquare: [P('M9 11l3 3L22 4'), P('M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11')],
      activity: [P('M22 12h-4l-3 9L9 3l-3 9H2')],
      megaphone: [P('M3 11l18-6v12L3 13v-2z'), P('M11.6 16.8a3 3 0 1 1-5.8-1.6')],
      message: [P('M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z')],
      gift: [P('M20 12v10H4V12'), R(2, 7, 20, 5, 1), P('M12 7v15'), P('M7 7a5 5 0 0 1 10 0')],
      newspaper: [R(3, 4, 18, 16, 2), P('M7 8h10'), P('M7 12h10'), P('M7 16h6')],
      chevD: [P('M6 9l6 6 6-6')],
      chevR: [P('M9 6l6 6-6 6')],
      close: [P('M18 6L6 18'), P('M6 6l12 12')],
      clock: [C(12, 12, 9), P('M12 7v5l3 2')],
      alert: [P('M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z'), P('M12 9v4'), P('M12 17h.01')],
      trendUp: [P('M23 6l-9.5 9.5-5-5L1 18'), P('M17 6h6v6')],
      trendDown: [P('M23 18l-9.5-9.5-5 5L1 6'), P('M17 18h6v-6')],
      info: [C(12, 12, 9), P('M12 16v-4'), P('M12 8h.01')],
      bell: [P('M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9'), P('M13.7 21a2 2 0 0 1-3.4 0')],
      logout: [P('M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'), P('M16 17l5-5-5-5'), P('M21 12H9')],
      search: [C(11, 11, 7), P('M21 21l-4.3-4.3')],
      star: [P('M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z')],
      download: [P('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'), P('M7 10l5 5 5-5'), P('M12 15V3')],
      send: [P('M22 2L11 13'), P('M22 2l-7 20-4-9-9-4z')],
      file: [P('M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'), P('M14 2v6h6')],
      plus: [P('M12 5v14'), P('M5 12h14')],
      phone: [P('M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z')],
      tag: [P('M20.6 13.4L12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8z')],
      arrowR: [P('M5 12h14'), P('M12 5l7 7-7 7')],
      pencil: [P('M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z')],
      heart: [P('M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z')],
      pin: [P('M12 17l-5 5V3h10v19z')],
      target: [C(12, 12, 9), C(12, 12, 5), C(12, 12, 1)],
      list: [P('M8 6h13'), P('M8 12h13'), P('M8 18h13'), P('M3 6h.01'), P('M3 12h.01'), P('M3 18h.01')],
      upload: [P('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'), P('M17 8l-5-5-5 5'), P('M12 3v12')],
    };

    function Icon(props) {
      const paths = ICONS[props.name] || [];
      return h('svg', { viewBox: '0 0 24 24', width: props.size || 16, height: props.size || 16, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', className: props.className, style: props.style }, paths.length ? paths.map(function (p, i) { return React.cloneElement(p, { key: 'ic' + i }); }) : null);
    }

    function Badge(props) {
      return h('span', { className: cx('tai-badge', props.variant && props.variant !== 'default' && 'tai-badge-' + props.variant, props.className) }, props.children);
    }

    function Card(props) {
      return h('div', { className: cx('tai-card', props.className) },
        (props.title || props.extra) ? h('div', { className: 'tai-card-h' }, props.title ? h('div', { className: 'tai-card-title' }, props.title) : null, props.extra || null) : null,
        h('div', { className: cx('tai-card-b', props.flush && 'tai-flush') }, props.children));
    }

    function Button(props) {
      return h('button', { className: cx('tai-btn', props.variant && 'tai-btn-' + props.variant, props.size === 'sm' && 'tai-btn-sm', props.className), onClick: props.onClick, disabled: props.disabled, title: props.title, style: props.style }, props.children);
    }

    function Progress(props) {
      const val = Math.min(100, Math.max(0, props.value || 0));
      return h('div', { className: cx('tai-progress', props.className), style: props.style }, h('div', { className: 'tai-progress-fill', style: { width: val + '%', background: props.color || 'var(--tai-primary)' } }));
    }

    function StatCard(props) {
      return h('div', { className: 'tai-card tai-stat' },
        h('div', { className: 'tai-stat-inner' },
          h('div', { className: 'tai-grow' },
            h('p', { className: 'tai-stat-label' }, props.label),
            h('p', { className: cx('tai-stat-value', props.colorCls), style: props.valueColor ? { color: props.valueColor } : null }, props.value, props.unit ? h('span', { className: 'tai-stat-unit' }, props.unit) : null),
            props.sub ? h('p', { className: 'tai-stat-sub' }, props.sub) : null),
          props.icon ? h('div', { className: cx('tai-stat-ic', props.tint) }, h(Icon, { name: props.icon, size: 16 })) : null));
    }

    function LegendRow(props) {
      return h('div', { className: 'tai-legend' }, props.series.map(function (s) { return h('span', { key: s.key, className: 'tai-legend-item' }, h('i', { style: { background: s.color } }), s.name); }));
    }

    function Table(props) {
      return h('div', { className: cx('tai-table-wrap', props.className) },
        h('table', { className: 'tai-table' },
          h('thead', null, h('tr', null, props.heads.map(function (hd, i) { return h('th', { key: i, className: hd.cls }, hd.label); }))),
          h('tbody', null, props.rows.map(function (r, i) {
            return h('tr', { key: i, className: r.cls }, r.cells.map(function (c, j) { return h('td', { key: j, className: c.cls }, c.node); }));
          }))));
    }

    function LineChartSVG(props) {
      const data = props.data, series = props.series, yMin = props.yMin, yMax = props.yMax;
      const W = props.width || 560, H = props.height || 200;
      const padL = 32, padR = 12, padT = 14, padB = 26;
      const iw = W - padL - padR, ih = H - padT - padB;
      const n = data.length;
      const x = function (i) { return padL + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw); };
      const y = function (v) { return padT + ((yMax - v) / (yMax - yMin)) * ih; };
      const kids = [];
      for (let g = 0; g <= 4; g++) {
        const gv = yMin + ((yMax - yMin) * g) / 4;
        kids.push(h('line', { key: 'gl' + g, x1: padL, y1: y(gv), x2: W - padR, y2: y(gv), stroke: 'var(--tai-border)', strokeWidth: 1, strokeDasharray: '3 3' }));
        kids.push(h('text', { key: 'gt' + g, x: padL - 6, y: y(gv) + 3, fill: 'var(--tai-muted-ink)', fontSize: 10, textAnchor: 'end' }, String(Math.round(gv))));
      }
      series.forEach(function (s) {
        const pts = data.map(function (d, i) { return x(i) + ',' + y(d[s.key]); });
        kids.push(h('path', { key: 'ln' + s.key, d: 'M' + pts.join(' L'), fill: 'none', stroke: s.color, strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' }));
        data.forEach(function (d, i) { kids.push(h('circle', { key: 'pt' + s.key + i, cx: x(i), cy: y(d[s.key]), r: 3, fill: '#fff', stroke: s.color, strokeWidth: 2 })); });
      });
      data.forEach(function (d, i) {
        const label = d.label || d.exam || d.month || '';
        kids.push(h('text', { key: 'xl' + i, x: x(i), y: H - 8, fill: 'var(--tai-muted-ink)', fontSize: 10, textAnchor: 'middle' }, label));
      });
      return h('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', style: { height: H, display: 'block' } }, kids.length ? kids : null);
    }

    function RadarSVG(props) {
      const dims = props.dims, series = props.series, size = props.size || 300;
      const c = size / 2, R = size / 2 - 42;
      const ang = function (i) { return -Math.PI / 2 + (i * 2 * Math.PI) / dims.length; };
      const pt = function (i, v) { return [c + R * (v / 100) * Math.cos(ang(i)), c + R * (v / 100) * Math.sin(ang(i))]; };
      const kids = [];
      for (let ring = 1; ring <= 4; ring++) {
        const rr = (R * ring) / 4;
        const pts = dims.map(function (d, i) { return [c + rr * Math.cos(ang(i)), c + rr * Math.sin(ang(i))]; });
        kids.push(h('polygon', { key: 'ring' + ring, points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), fill: 'none', stroke: 'var(--tai-border)', strokeWidth: 1 }));
      }
      dims.forEach(function (d, i) {
        kids.push(h('line', { key: 'ax' + i, x1: c, y1: c, x2: c + R * Math.cos(ang(i)), y2: c + R * Math.sin(ang(i)), stroke: 'var(--tai-border)', strokeWidth: 1 }));
        const lx = c + (R + 22) * Math.cos(ang(i)), ly = c + (R + 22) * Math.sin(ang(i));
        kids.push(h('text', { key: 'lb' + i, x: lx, y: ly, fill: 'var(--tai-ink)', fontSize: 11, textAnchor: 'middle', dominantBaseline: 'middle' }, d.ability));
      });
      series.forEach(function (s) {
        const pts = dims.map(function (d, i) { return pt(i, d[s.key]); });
        kids.push(h('polygon', { key: 'poly' + s.key, points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), fill: s.color, fillOpacity: 0.16, stroke: s.color, strokeWidth: 2, strokeLinejoin: 'round' }));
        pts.forEach(function (p, i) { kids.push(h('circle', { key: 'dp' + s.key + i, cx: p[0], cy: p[1], r: 2.5, fill: s.color })); });
      });
      return h('svg', { viewBox: '0 0 ' + size + ' ' + size, width: '100%', style: { maxWidth: size, display: 'block', margin: '0 auto' } }, kids.length ? kids : null);
    }

    function GroupedBars(props) {
      const items = props.items, series = props.series, H = props.height || 140;
      return h('div', null,
        h('div', { className: 'tai-gbar-flex' }, items.map(function (item) {
          return h('div', { key: item.label, className: 'tai-gbar-group' },
            series.map(function (s) {
              return h('div', { key: s.key, className: 'tai-gbar-col', title: s.name + ': ' + item[s.key] },
                h('div', { className: 'tai-gbar-track', style: { height: H } },
                  h('div', { className: 'tai-gbar-bar', style: { height: Math.max(2, (item[s.key] / 100) * (H - 20)) + 'px', background: s.color } })),
                h('span', { className: 'tai-gbar-num', style: { color: s.color } }, item[s.key]));
            }),
            h('div', { className: 'tai-gbar-cat' }, item.label));
        })),
        h(LegendRow, { series: series }));
    }

    function VBarChart(props) {
      const items = props.items, series = props.series, H = props.height || 170, base = props.base || 0;
      return h('div', null,
        h('div', { className: 'tai-gbar-flex', style: { gap: 8 } }, items.map(function (item) {
          return h('div', { key: item.label, className: 'tai-gbar-group' },
            series.map(function (s) {
              return h('div', { key: s.key, className: 'tai-gbar-col', title: s.name + ': ' + item[s.key] },
                h('div', { className: 'tai-gbar-track', style: { height: H } },
                  h('div', { className: 'tai-gbar-bar', style: { height: Math.max(2, ((item[s.key] - base) / (100 - base)) * (H - 20)) + 'px', background: s.color } })),
                h('span', { className: 'tai-gbar-num', style: { color: s.color } }, item[s.key]));
            }),
            h('div', { className: 'tai-gbar-cat', style: { fontSize: 11 } }, item.label));
        })),
        h(LegendRow, { series: series }));
    }

    function Donut(props) {
      const segs = props.segments, size = props.size || 168, thick = props.thick || 26;
      let total = 0;
      segs.forEach(function (s) { total += s.value; });
      if (!total) total = 1;
      let acc = 0;
      const stops = segs.map(function (s) {
        const from = (acc / total) * 360;
        acc += s.value;
        const to = (acc / total) * 360;
        return s.fill + ' ' + from.toFixed(1) + 'deg ' + to.toFixed(1) + 'deg';
      });
      return h('div', { className: 'tai-donut-row' },
        h('div', { className: 'tai-donut', style: { width: size, height: size, background: 'conic-gradient(' + stops.join(', ') + ')' } },
          h('div', { className: 'tai-donut-hole', style: { width: size - thick * 2, height: size - thick * 2 } },
            h('div', { className: 'tai-donut-center' }, props.center || null))),
        h('div', { className: 'tai-donut-legend' }, segs.map(function (s) {
          return h('div', { key: s.name, className: 'tai-donut-li' }, h('i', { style: { background: s.fill } }), h('span', { className: 'tai-donut-name' }, s.name), h('span', { className: 'tai-donut-val' }, s.value + (props.unit || '')));
        })));
    }

    function PageHead(props) {
      return h('div', { className: 'tai-page-head' },
        h('div', null, h('h1', { className: 'tai-page-title' }, props.title), h('p', { className: 'tai-page-sub' }, props.sub)),
        props.extra || null);
    }

    function Chip(props) {
      return h('span', { className: cx('tai-chip', props.className) }, props.children);
    }

    // ── AI 生成按钮 ──
    function AiBtn(props) {
      const [loading, setLoading] = useState(false);
      const onClick = function () {
        if (loading || !props.onGenerate) return;
        setLoading(true);
        props.onGenerate().then(function (text) {
          if (text && props.onResult) props.onResult(text);
        }).catch(function () {}).finally(function () { setLoading(false); });
      };
      return h('button', { className: 'tai-ai-btn', onClick: onClick, disabled: loading || props.disabled, title: props.title || 'AI 生成' },
        loading ? h('span', { className: 'tai-ai-spin' }) : h(Icon, { name: 'sparkles', size: 12 }),
        loading ? '生成中…' : (props.label || 'AI生成'));
    }

    // ── 模态框 ──
    function Modal(props) {
      if (!props.open) return null;
      return h('div', { className: 'tai-modal-bg', onClick: function (e) { if (e.target === e.currentTarget && props.onClose) props.onClose(); } },
        h('div', { className: 'tai-modal' },
          h('div', { className: 'tai-modal-head' },
            h('span', { className: 'tai-modal-title' }, props.title),
            props.onClose ? h('button', { className: 'tai-close', onClick: props.onClose, style: { width: 26, height: 26 } }, h(Icon, { name: 'close', size: 14 })) : null),
          h('div', { className: 'tai-modal-body' }, props.children),
          props.footer ? h('div', { className: 'tai-modal-foot' }, props.footer) : null));
    }

    // ── 确认对话框 ──
    function ConfirmDialog(props) {
      if (!props.open) return null;
      return h('div', { className: 'tai-modal-bg', onClick: function (e) { if (e.target === e.currentTarget && props.onCancel) props.onCancel(); } },
        h('div', { className: 'tai-modal', style: { maxWidth: 400 } },
          h('div', { className: 'tai-modal-head' },
            h('span', { className: 'tai-modal-title' }, props.title || '确认操作')),
          h('div', { className: 'tai-modal-body' },
            h('p', { style: { fontSize: 13, color: 'var(--tai-muted-ink)' } }, props.message || '确定要执行此操作吗？')),
          h('div', { className: 'tai-modal-foot' },
            h(Button, { variant: 'ghost', onClick: props.onCancel }, '取消'),
            h(Button, { variant: 'primary', onClick: props.onConfirm, style: props.danger ? { background: 'var(--tai-red)', borderColor: 'var(--tai-red)' } : null }, props.confirmText || '确定'))));
    }

    // ==================== 页面 ====================

    function PageToday(props) {
      const d = props.d, go = props.go;
      const [tasks, setTasks] = useState(d.todayTasks);
      const done = tasks.filter(function (t) { return t.done; }).length;
      const total = tasks.length;
      const prepAvg = Math.round(d.prepProgress.reduce(function (a, p) { return a + p.progress; }, 0) / d.prepProgress.length);
      const prioColor = { high: d.palette.red, medium: d.palette.accent, low: '#9AA0AF' };
      const prioLabel = { high: '高', medium: '中', low: '低' };
      const toggle = function (id) { setTasks(tasks.map(function (t) { return t.id === id ? Object.assign({}, t, { done: !t.done }) : t; })); };
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '今日工作台', sub: d.todayDate + ' · ' + d.teacher.name + '老师，早上好', extra: h(Badge, { variant: 'outline' }, done + '/' + total + ' 任务完成') }),
        h('div', { className: 'tai-grid4' },
          h(StatCard, { label: '今日课程', value: d.todaySchedule.length, unit: '节', sub: d.todaySchedule.filter(function (c) { return c.status === 'done'; }).length + '节已完成', icon: 'calendar', tint: 'tai-ic-primary', valueColor: d.palette.primary }),
          h(StatCard, { label: '待办任务', value: total - done, unit: '项', sub: done + '项已完成', icon: 'list', tint: 'tai-ic-accent', valueColor: d.palette.accent }),
          h(StatCard, { label: '待批作业', value: 18, unit: '份', sub: '初三(1)班作文', icon: 'file', tint: 'tai-ic-red', valueColor: d.palette.red }),
          h(StatCard, { label: '备课进度', value: prepAvg, unit: '%', sub: '今日课程', icon: 'pencil', tint: 'tai-ic-green', valueColor: d.palette.green })),
        h('div', { className: 'tai-grid2' },
          h(Card, { title: '今日课程', extra: h(Button, { variant: 'ghost', size: 'sm', onClick: function () { go('schedule'); } }, '查看完整课表', h(Icon, { name: 'chevR', size: 12 })) },
            h('div', { className: 'tai-list' }, d.todaySchedule.map(function (cls, i) {
              return h('div', { key: i, className: 'tai-li', style: cls.status === 'upcoming' ? { borderColor: d.palette.primary, background: 'rgba(79,99,210,.05)' } : null },
                h('div', { style: { color: cls.status === 'done' ? d.palette.green : d.palette.primary, marginTop: 2 } }, h(Icon, { name: cls.status === 'done' ? 'check' : 'clock', size: 15 })),
                h('div', { className: 'tai-grow' },
                  h('div', { className: 'tai-flex' }, h('span', { className: 'tai-bold', style: { fontSize: 13 } }, cls.subject), h(Badge, { variant: 'secondary' }, cls.className), cls.status === 'upcoming' ? h(Badge, null, '即将上课') : null),
                  h('p', { className: 'tai-sm tai-muted', style: { marginTop: 3 } }, cls.time + ' · ' + cls.room),
                  h('p', { className: 'tai-sm', style: { marginTop: 2, opacity: .8 } }, cls.lessonTitle)),
                cls.status === 'upcoming' ? h(Button, { variant: 'outline', size: 'sm', onClick: function () { go('planning'); } }, '查看教案') : null);
            }))),
          h(Card, { title: '待办任务', extra: h('span', { className: 'tai-sm tai-muted' }, done + '/' + total + ' 完成') },
            h('div', { className: 'tai-list' }, tasks.map(function (t) {
              return h('div', { key: t.id, className: 'tai-li', style: { cursor: 'pointer', opacity: t.done ? .55 : 1 }, onClick: function () { toggle(t.id); } },
                h('div', { style: { color: t.done ? d.palette.green : '#C4C9D4', marginTop: 2 } }, h(Icon, { name: t.done ? 'check' : 'circle', size: 15 })),
                h('p', { className: 'tai-grow', style: { fontSize: 13, textDecoration: t.done ? 'line-through' : 'none', color: t.done ? 'var(--tai-muted-ink)' : 'var(--tai-ink)' } }, t.content),
                h('span', { style: { color: prioColor[t.priority], fontSize: 10.5, fontWeight: 600 } }, prioLabel[t.priority]));
            })))),
        h(Card, { title: '备课进度', extra: h(Button, { variant: 'ghost', size: 'sm', onClick: function () { go('planning'); } }, '进入备课中心', h(Icon, { name: 'chevR', size: 12 })) },
          h('div', { className: 'tai-grid2' }, d.prepProgress.map(function (item, i) {
            return h('div', { key: i, style: { border: '1px solid var(--tai-border)', borderRadius: 6, padding: '10px 12px' } },
              h('div', { className: 'tai-between' },
                h('div', { className: 'tai-flex' }, h(Badge, { variant: 'outline' }, item.className), h('span', { style: { fontSize: 13, fontWeight: 500 } }, item.lesson)),
                h('span', { className: 'tai-bold', style: { fontSize: 12 } }, item.progress + '%')),
              h(Progress, { value: item.progress, style: { marginTop: 8 } }),
              h('p', { className: 'tai-sm tai-muted', style: { marginTop: 6 } }, item.status === 'done' ? '✓ 备课完成' : item.status === 'in_progress' ? '编辑中' : '未开始'));
          }))),
        h('div', { className: 'tai-card', style: { borderColor: d.palette.primary, background: 'rgba(79,99,210,.05)' } },
          h('div', { className: 'tai-card-b', style: { display: 'flex', gap: 12, alignItems: 'flex-start' } },
            h('div', { style: { color: d.palette.primary, marginTop: 2 } }, h(Icon, { name: 'alert', size: 18 })),
            h('div', { className: 'tai-grow' },
              h('p', { className: 'tai-bold' }, '下一步工作建议'),
              h('p', { className: 'tai-sm', style: { marginTop: 4, color: 'var(--tai-muted-ink)' } }, '距初三(3)班语文课还有约3小时，建议完成该班《背影》教案最后修改（剩余25%），重点调整提问梯度——先整体把握，再精析细节。'),
              h('div', { className: 'tai-flex', style: { marginTop: 10 } },
                h(Button, { variant: 'primary', size: 'sm', onClick: function () { go('planning'); } }, '立即备课'),
                h(Button, { variant: 'outline', size: 'sm', onClick: function () { go('ai'); } }, '问AI助手'))))));
    }

    function PageCockpit(props) {
      const d = props.d;
      const [tab, setTab] = useState('evidence');
      const pal = d.palette;
      const riskCfg = { high: { label: '高风险', color: pal.red }, medium: { label: '中风险', color: pal.accent }, low: { label: '低风险', color: pal.green } };
      let content;
      if (tab === 'evidence') {
        content = h('div', { className: 'tai-space', style: { marginTop: 14 } },
          h('div', { className: 'tai-grid3' }, d.cockpit.classComparison.map(function (cls) {
            const cfg = riskCfg[cls.risk];
            return h('div', { key: cls.className, className: 'tai-card', style: { borderColor: cfg.color } },
              h('div', { className: 'tai-card-b' },
                h('div', { className: 'tai-between' },
                  h('span', { className: 'tai-bold' }, cls.className),
                  h(Badge, { variant: 'outline', className: 'tai-badge-' + cls.risk }, cfg.label)),
                h('div', { style: { marginTop: 10, display: 'flex', flexDirection: 'column', gap: 7 } },
                  h('div', { className: 'tai-between' }, h('span', { className: 'tai-sm tai-muted' }, '综合均分'), h('span', { className: 'tai-sm tai-bold' }, cls.avgScore + ' 分')),
                  h('div', { className: 'tai-between' }, h('span', { className: 'tai-sm tai-muted' }, '课堂参与度'), h('span', { className: 'tai-sm tai-bold' }, cls.participation + '%')),
                  h('div', { className: 'tai-between' }, h('span', { className: 'tai-sm tai-muted' }, '任务完成率'), h('span', { className: 'tai-sm tai-bold' }, cls.completionRate + '%')))));
          })),
          h(Card, { title: '平行班数据对比' },
            h(GroupedBars, { items: d.cockpit.classComparison.map(function (c) { return { label: c.className, avgScore: c.avgScore, participation: c.participation, completionRate: c.completionRate }; }), series: [{ key: 'avgScore', name: '均分', color: pal.primary }, { key: 'participation', name: '参与度%', color: pal.accent }, { key: 'completionRate', name: '完成率%', color: pal.green }] })));
      } else if (tab === 'ability') {
        content = h('div', { className: 'tai-space', style: { marginTop: 14 } },
          h(Card, { title: '学生五维能力掌握度' },
            h(RadarSVG, { dims: d.cockpit.abilityMastery, series: [{ key: 'class1', name: '初三(1)班', color: pal.primary }, { key: 'class2', name: '初三(2)班', color: pal.accent }, { key: 'class3', name: '初三(3)班', color: pal.green }] }),
            h(Table, { heads: [{ label: '能力维度' }, { label: '初三(1)班', cls: 'tai-table-c' }, { label: '初三(2)班', cls: 'tai-table-c' }, { label: '初三(3)班', cls: 'tai-table-c' }], rows: d.cockpit.abilityMastery.map(function (row) {
              return { cells: [{ node: row.ability }, { node: h('span', { style: { color: pal.primary, fontWeight: 600 } }, row.class1 + '%'), cls: 'tai-table-c' }, { node: h('span', { style: { color: pal.accent, fontWeight: 600 } }, row.class2 + '%'), cls: 'tai-table-c' }, { node: h('span', { style: { color: pal.green, fontWeight: 600 } }, row.class3 + '%'), cls: 'tai-table-c' }] };
            }) })));
      } else {
        content = h('div', { className: 'tai-space', style: { marginTop: 14 } }, d.cockpit.risks.map(function (risk) {
          const cfg = riskCfg[risk.level];
          return h('div', { key: risk.id, className: 'tai-card', style: { borderColor: cfg.color } },
            h('div', { className: 'tai-card-b' },
              h('div', { className: 'tai-flex', style: { alignItems: 'flex-start' } },
                h('div', { style: { color: cfg.color, marginTop: 2 } }, h(Icon, { name: risk.level === 'high' ? 'alert' : risk.level === 'medium' ? 'trendDown' : 'info', size: 18 })),
                h('div', { className: 'tai-grow' },
                  h('div', { className: 'tai-flex' }, h('p', { className: 'tai-bold' }, risk.title), h(Badge, { variant: 'outline', className: 'tai-badge-' + risk.level }, cfg.label)),
                  h('p', { className: 'tai-sm', style: { marginTop: 5, color: 'var(--tai-muted-ink)' } }, risk.desc),
                  h('div', { className: 'tai-sug', style: { marginTop: 8, background: 'var(--tai-muted)' } }, h(Icon, { name: 'trendUp', size: 14, style: { color: pal.primary, marginTop: 1 } }), h('span', { className: 'tai-grow' }, risk.suggestion))))));
        }));
      }
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '教学驾驶舱', sub: '串联课表·备课·课堂·学情·复盘，判断学习是否真正发生' }),
        h(Card, { title: '学习发生度证据（本周）' },
          h('div', { className: 'tai-list' }, d.cockpit.learningEvidence.map(function (item, i) {
            return h('div', { key: i, className: 'tai-li', style: item.verified ? { borderColor: 'rgba(63,143,99,.35)', background: 'rgba(63,143,99,.05)' } : null },
              h('div', { style: { color: item.verified ? pal.green : '#9AA0AF', marginTop: 2 } }, h(Icon, { name: item.verified ? 'check' : 'info', size: 15 })),
              h('div', { className: 'tai-grow' },
                h('p', { className: 'tai-bold', style: { fontSize: 13 } }, item.lesson),
                h('p', { className: 'tai-sm', style: { marginTop: 3, color: 'var(--tai-muted-ink)' } }, item.evidence)),
              item.verified ? null : h(Badge, { variant: 'outline' }, '待复盘'));
          })),
          h('p', { className: 'tai-note', style: { marginTop: 10 } }, '💡 提醒：学习发生的核心证据是学生的主动迁移与延伸，而非上课完成状态。')),
        h('div', { className: 'tai-tabs' },
          h('button', { className: cx('tai-tab', tab === 'evidence' && 'on'), onClick: function () { setTab('evidence'); } }, '平行班对比'),
          h('button', { className: cx('tai-tab', tab === 'ability' && 'on'), onClick: function () { setTab('ability'); } }, '能力掌握度'),
          h('button', { className: cx('tai-tab', tab === 'risks' && 'on'), onClick: function () { setTab('risks'); } }, '教学风险')),
        content);
    }

    function PageSchedule(props) {
      const d = props.d;
      const ws = d.weekSchedule;
      const pal = d.palette;
      const cellColor = function (subj) {
        if (subj === '备课') return { bg: 'rgba(240,238,233,.8)', fg: '#6E7689' };
        if (subj === '班会') return { bg: 'rgba(224,123,90,.12)', fg: pal.accent };
        return { bg: 'rgba(79,99,210,.09)', fg: pal.primary };
      };
      const rows = ws.periods.map(function (p, pi) {
        const cells = [{ node: h('div', null, h('div', { className: 'tai-bold' }, p.label), h('div', { className: 'tai-sm tai-muted' }, p.time)), cls: 'tai-sch-period' }];
        ws.days.forEach(function (day, di) {
          const cell = ws.cells.find(function (c) { return c.day === di && c.period === pi; });
          if (!cell) { cells.push({ node: '' }); return; }
          const cc = cellColor(cell.subject);
          const isToday = di === 3;
          cells.push({ node: h('div', { className: 'tai-sch-cell', style: { background: cc.bg, border: isToday ? '1px solid ' + pal.primary : '1px solid transparent' } },
            h('div', { className: 'tai-sch-sub', style: { color: cc.fg } }, cell.subject),
            h('div', { className: 'tai-sch-cls' }, cell.className),
            h('div', { className: 'tai-sch-tit' }, cell.lessonTitle),
            h('div', { className: 'tai-sch-loc' }, cell.location)) });
        });
        return { cells: cells };
      });
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '个人课表', sub: '本周课表 · 单节课可直接跳转备课资源与课后复盘' }),
        h(Card, { title: '2025-2026 学年下学期 · 本周课表', extra: h(Badge, { variant: 'secondary' }, '今日 · 周四') },
          h('div', { className: 'tai-sch-wrap' },
            h('table', { className: 'tai-sch' },
              h('thead', null, h('tr', null, h('th', null, '节次'), ws.days.map(function (day, i) { return h('th', { key: i }, day); }))),
              h('tbody', null, rows.map(function (row, ri) { return h('tr', { key: ri }, row.cells.map(function (cell, ci) { return h('td', { key: ci, className: cell.cls }, cell.node); })); }))))),
        h('div', { className: 'tai-legend' },
          h('span', { className: 'tai-legend-item' }, h('i', { style: { background: pal.primary } }), '语文'),
          h('span', { className: 'tai-legend-item' }, h('i', { style: { background: pal.accent } }), '班会'),
          h('span', { className: 'tai-legend-item' }, h('i', { style: { background: '#C4C9D4' } }), '备课/自习')));
    }

    function PageCalendar(props) {
      const d = props.d;
      const [sel, setSel] = useState('2026-08-13');
      const pal = d.palette;
      const typeColor = { class: pal.primary, meeting: pal.accent, exam: pal.red, school: pal.green };
      const typeLabel = { class: '课程', meeting: '会议', exam: '考试', school: '校级' };
      const firstDay = new Date(2026, 7, 1).getDay();
      const daysInMonth = new Date(2026, 8, 0).getDate();
      const pad = firstDay === 0 ? 6 : firstDay - 1;
      const cells = [];
      for (let i = 0; i < pad; i++) cells.push(null);
      for (let day = 1; day <= daysInMonth; day++) cells.push(day);
      const dateStr = function (day) { return '2026-08-' + (day < 10 ? '0' : '') + day; };
      const selEvents = d.calendarEvents.filter(function (e) { return e.date === sel; });
      const calRows = [];
      for (let i = 0; i < cells.length; i += 7) {
        const week = cells.slice(i, i + 7);
        calRows.push(h('tr', { key: i }, week.map(function (day, j) {
          if (day === null || day === undefined) return h('td', { key: j, className: 'blank' });
          const ds = dateStr(day);
          const evs = d.calendarEvents.filter(function (e) { return e.date === ds; });
          const isToday = ds === '2026-08-13';
          return h('td', { key: j, className: cx(isToday && 'today', sel === ds && 'sel'), onClick: function () { setSel(ds); } },
            h('div', { className: 'd' }, day),
            evs.length ? h('div', { className: 'dots' }, evs.map(function (e, k) { return h('i', { key: k, className: 'dot', style: { background: typeColor[e.type] } }); })) : null);
        })));
      }
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '教学日历', sub: '2026年8月 · 同步学校行事历，提前规划学期任务' }),
        h('div', { className: 'tai-grid2', style: { gridTemplateColumns: '1.6fr 1fr' } },
          h(Card, { title: '2026 年 8 月' },
            h('table', { className: 'tai-cal' },
              h('thead', null, h('tr', null, ['一', '二', '三', '四', '五', '六', '日'].map(function (wd, i) { return h('th', { key: i }, wd); }))),
              h('tbody', null, calRows))),
          h(Card, { title: sel === '2026-08-13' ? '今日安排' : sel + ' 安排' },
            selEvents.length ? h('div', { className: 'tai-list' }, selEvents.map(function (e, i) {
              return h('div', { key: i, className: 'tai-li' },
                h('div', { style: { width: 8, height: 8, borderRadius: '50%', background: typeColor[e.type], marginTop: 5, flexShrink: 0 } }),
                h('div', { className: 'tai-grow' }, h('p', { className: 'tai-bold', style: { fontSize: 13 } }, e.title), h('p', { className: 'tai-sm tai-muted', style: { marginTop: 3 } }, e.className)),
                h(Badge, { variant: 'secondary' }, typeLabel[e.type]));
            })) : h('p', { className: 'tai-sm tai-muted' }, '当天暂无安排'))),
        h(Card, { title: '学期教学规划' },
          h('div', { className: 'tai-list' }, d.semesterPlanning.map(function (p, i) {
            return h('div', { key: i, className: 'tai-li' },
              h(Badge, { variant: 'outline' }, p.week),
              h('div', { className: 'tai-grow' },
                h('p', { className: 'tai-bold', style: { fontSize: 13 } }, p.theme),
                h('div', { className: 'tai-flex', style: { marginTop: 5, flexWrap: 'wrap' } }, p.units.map(function (u, k) { return h(Chip, { key: k }, u); }))));
          }))));
    }

    function PagePlanning(props) {
      const d = props.d;
      const notify = props.notify || function () {};
      const pal = d.palette;
      const [plans, setPlans] = useState(d.lessonPlans || []);
      const [openId, setOpenId] = useState(-1);
      const [editPlan, setEditPlan] = useState(null);   // null = closed, {} = new, {...} = editing
      const [deleteId, setDeleteId] = useState(null);
      const statusMap = { completed: { label: '已完成', v: 'green' }, draft: { label: '草稿', v: 'accent' }, not_started: { label: '未开始', v: 'outline' } };

      // AI generate helper
      const aiGen = function (scene, context) {
        return aiGenerate(scene, context || '');
      };

      // CRUD: save plans list (state + data sync + Host fs 持久化)
      const savePlans = function (next) {
        setPlans(next);
        d.lessonPlans = next;
        saveLessonPlans(next);
      };

      // 进入备课中心时从 Host 加载持久化教案（进程重启后改动不丢失）
      useEffect(function () {
        let alive = true;
        loadLessonPlans().then(function (r) {
          if (alive && r && Array.isArray(r.plans)) {
            setPlans(r.plans);
            d.lessonPlans = r.plans;
          }
        }).catch(function () {});
        return function () { alive = false; };
      }, []);

      // New plan template
      const newPlan = function () {
        return { id: Date.now(), title: '', className: d.teacher.classes ? d.teacher.classes[0] : '', subject: d.teacher.subject || '', date: new Date().toISOString().slice(0, 10), status: 'draft', aiScore: 0, objective: '', flow: [], aiSuggestions: [], classAdaptation: '', materials: '', postEvidence: '', adjustmentNotes: '' };
      };

      // Delete confirm
      const doDelete = function () {
        if (!deleteId) return;
        savePlans(plans.filter(function (p) { return p.id !== deleteId; }));
        if (openId === deleteId) setOpenId(-1);
        setDeleteId(null);
        notify('教案已删除');
      };

      // Edit form field with AI button
      const aiField = function (label, value, setter, scene, context, isTextarea) {
        const onAi = function () {
          return aiGen(scene, context).then(function (text) {
            if (text) setter(value ? value + '\n' + text : text);
          });
        };
        const inputEl = isTextarea
          ? h('div', { className: 'tai-textarea-wrap' },
              h('textarea', { className: 'tai-textarea', value: value, onChange: function (e) { setter(e.target.value); }, rows: 3 }),
              h(AiBtn, { label: 'AI', onGenerate: onAi, title: 'AI生成' + label }))
          : h('div', { className: 'tai-field-row' },
              h('input', { className: 'tai-input', value: value, onChange: function (e) { setter(e.target.value); } }),
              h(AiBtn, { label: 'AI', onGenerate: function () { return onAi().then(function () {}); }, title: 'AI生成' + label }));
        return h('div', { className: 'tai-field' }, h('label', { className: 'tai-field-label' }, label), inputEl);
      };

      // Edit dialog content
      const editModal = editPlan !== null ? (function () {
        const p = editPlan;
        const set = function (key) { return function (v) { var n = Object.assign({}, p); n[key] = v; setEditPlan(n); }; };
        const setFlow = function (flow) { setEditPlan(Object.assign({}, p, { flow: flow })); };
        const formCtx = (p.title || '本课') + ' ' + (p.className || '') + ' ' + (p.subject || '');

        // Flow step editing
        const flowEdit = h('div', { className: 'tai-field' },
          h('label', { className: 'tai-field-label' }, '课堂流程'),
          h('div', { className: 'tai-flow-edit' },
            p.flow.map(function (f, i) {
              const updStep = function (v) { var nf = p.flow.slice(); nf[i] = Object.assign({}, nf[i], { step: v }); setFlow(nf); };
              const updDesc = function (v) { var nf = p.flow.slice(); nf[i] = Object.assign({}, nf[i], { desc: v }); setFlow(nf); };
              const updTime = function (v) { var nf = p.flow.slice(); nf[i] = Object.assign({}, nf[i], { time: parseInt(v) || 0 }); setFlow(nf); };
              const rmStep = function () { setFlow(p.flow.filter(function (_, j) { return j !== i; })); };
              return h('div', { key: i, className: 'tai-flow-edit-row' },
                h('span', { style: { fontSize: 12, color: 'var(--tai-muted-ink)', width: 20, textAlign: 'center' } }, (i + 1) + '.'),
                h('input', { className: 'tai-input tai-input-sm', value: f.step, onChange: function (e) { updStep(e.target.value); }, placeholder: '步骤' }),
                h('input', { className: 'tai-input', style: { flex: 1 }, value: f.desc, onChange: function (e) { updDesc(e.target.value); }, placeholder: '描述' }),
                h('input', { className: 'tai-input tai-input-sm', value: String(f.time || 0), onChange: function (e) { updTime(e.target.value); }, placeholder: '分' }),
                h('span', { style: { fontSize: 11, color: 'var(--tai-muted-ink)' } }, 'min'),
                h(Button, { variant: 'ghost', size: 'sm', onClick: rmStep, style: { padding: '2px 6px' } }, '×'));
            }),
            h('div', { className: 'tai-flex' },
              h(Button, { variant: 'outline', size: 'sm', onClick: function () { setFlow(p.flow.concat([{ step: '', desc: '', time: 5 }])); } }, h(Icon, { name: 'plus', size: 12 }), '添加步骤'),
              h(AiBtn, { label: 'AI生成步骤', onGenerate: function () { return aiGen('flowStep', formCtx).then(function (text) { if (text) setFlow(p.flow.concat([{ step: 'AI建议', desc: text, time: 5 }])); }); } }))));

        const onSave = function () {
          if (!p.title) { notify('请填写教案标题'); return; }
          var next = plans.slice();
          var idx = -1;
          for (var i = 0; i < next.length; i++) { if (next[i].id === p.id) { idx = i; break; } }
          if (idx >= 0) { next[idx] = p; } else { next.unshift(p); }
          savePlans(next);
          setEditPlan(null);
          notify('教案已保存');
        };

        return h(Modal, { open: true, title: p.title ? '编辑教案 — ' + p.title : '新建教案', onClose: function () { setEditPlan(null); }, footer: h('div', null, h(Button, { variant: 'ghost', onClick: function () { setEditPlan(null); } }, '取消'), h(Button, { variant: 'primary', onClick: onSave }, '保存')) },
          aiField('教案标题', p.title, set('title'), 'general', '教案标题', false),
          h('div', { className: 'tai-grid2' },
            h('div', { className: 'tai-field' }, h('label', { className: 'tai-field-label' }, '班级'), h('select', { className: 'tai-input', value: p.className, onChange: function (e) { set('className')(e.target.value); } }, (d.teacher.classes || []).map(function (c) { return h('option', { key: c, value: c }, c); }))),
            h('div', { className: 'tai-field' }, h('label', { className: 'tai-field-label' }, '日期'), h('input', { className: 'tai-input', type: 'date', value: p.date, onChange: function (e) { set('date')(e.target.value); } }))),
          h('div', { className: 'tai-field' }, h('label', { className: 'tai-field-label' }, '状态'), h('select', { className: 'tai-input', value: p.status, onChange: function (e) { set('status')(e.target.value); } }, Object.keys(statusMap).map(function (k) { return h('option', { key: k, value: k }, statusMap[k].label); }))),
          aiField('教学目标', p.objective, set('objective'), 'objective', formCtx, true),
          flowEdit,
          aiField('学情与班级适配', p.classAdaptation || '', set('classAdaptation'), 'classAdaptation', formCtx, true),
          aiField('教学资源/材料', p.materials || '', set('materials'), 'materials', formCtx, true),
          aiField('课后证据收集', p.postEvidence || '', set('postEvidence'), 'postEvidence', formCtx, true),
          aiField('调整反思记录', p.adjustmentNotes || '', set('adjustmentNotes'), 'adjustmentNotes', formCtx, true));
      })() : null;

      // Delete confirm dialog
      const delPlan = deleteId ? plans.find(function (p) { return p.id === deleteId; }) : null;
      const delDialog = h(ConfirmDialog, { open: !!deleteId, title: '删除教案', message: delPlan ? '确定要删除教案「' + delPlan.title + '」吗？此操作不可撤销。' : '', confirmText: '删除', danger: true, onConfirm: doDelete, onCancel: function () { setDeleteId(null); } });

      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '备课中心', sub: '一体化备课空间 · AI 自动校验目标、任务、提问梯度与时间分配', extra: h(Button, { variant: 'primary', size: 'sm', onClick: function () { setEditPlan(newPlan()); } }, h(Icon, { name: 'plus', size: 14 }), '新建教案') }),
        plans.map(function (plan) {
          const st = statusMap[plan.status] || statusMap.draft;
          const open = openId === plan.id;
          const scoreColor = plan.aiScore >= 85 ? pal.green : plan.aiScore >= 60 ? pal.accent : '#C4C9D4';
          let detail = null;
          if (open) {
            const parts = [];
            if (plan.objective) {
              parts.push(h('div', null, h('p', { className: 'tai-sm tai-bold', style: { marginBottom: 4 } }, '教学目标'), h('p', { className: 'tai-sm', style: { color: 'var(--tai-muted-ink)' } }, plan.objective)));
            }
            if (plan.flow.length) {
              parts.push(h('div', null,
                h('p', { className: 'tai-sm tai-bold', style: { marginBottom: 6 } }, '课堂流程'),
                h('div', { className: 'tai-flow' }, plan.flow.map(function (f, i) {
                  return h('span', { key: i, className: 'tai-flow-step' }, h('b', null, (i + 1) + '.' + f.step), f.desc, h('span', { className: 'tai-muted' }, f.time + 'min'));
                }))));
            }
            if (plan.classAdaptation) {
              parts.push(h('div', null, h('p', { className: 'tai-sm tai-bold', style: { marginBottom: 4 } }, '学情适配'), h('p', { className: 'tai-sm', style: { color: 'var(--tai-muted-ink)' } }, plan.classAdaptation)));
            }
            if (plan.materials) {
              parts.push(h('div', null, h('p', { className: 'tai-sm tai-bold', style: { marginBottom: 4 } }, '教学材料'), h('p', { className: 'tai-sm', style: { color: 'var(--tai-muted-ink)' } }, plan.materials)));
            }
            if (plan.postEvidence) {
              parts.push(h('div', null, h('p', { className: 'tai-sm tai-bold', style: { marginBottom: 4 } }, '课后证据'), h('p', { className: 'tai-sm', style: { color: 'var(--tai-muted-ink)' } }, plan.postEvidence)));
            }
            if (plan.adjustmentNotes) {
              parts.push(h('div', null, h('p', { className: 'tai-sm tai-bold', style: { marginBottom: 4 } }, '调整反思'), h('p', { className: 'tai-sm', style: { color: 'var(--tai-muted-ink)' } }, plan.adjustmentNotes)));
            }
            if (plan.aiSuggestions.length) {
              parts.push(h('div', null,
                h('p', { className: 'tai-sm tai-bold', style: { marginBottom: 6 } }, 'AI 校验建议'),
                h('div', { className: 'tai-space', style: { gap: 6 } }, plan.aiSuggestions.map(function (s, i) {
                  const sc = s.type === 'good' ? pal.green : s.type === 'warning' ? pal.yellow : pal.red;
                  return h('div', { key: i, className: 'tai-sug', style: { background: 'rgba(240,238,233,.6)' } }, h(Icon, { name: s.type === 'good' ? 'check' : 'alert', size: 14, style: { color: sc, marginTop: 1 } }), h('span', { className: 'tai-grow' }, s.text));
                }))));
            }
            detail = h('div', { className: 'tai-space', style: { gap: 10, marginTop: 12 } }, parts.map(function (p, i) { return React.cloneElement(p, { key: 'pd' + i }); }));
          }
          return h('div', { key: plan.id, className: 'tai-card' },
            h('div', { className: 'tai-card-b' },
              h('div', { className: 'tai-between' },
                h('div', { className: 'tai-grow' },
                  h('div', { className: 'tai-flex' }, h('p', { className: 'tai-bold', style: { fontSize: 15 } }, plan.title || '未命名教案'), h(Badge, { variant: st.v }, st.label), h(Badge, { variant: 'secondary' }, plan.className)),
                  h('p', { className: 'tai-sm tai-muted', style: { marginTop: 4 } }, plan.date + ' · ' + plan.subject + ' · ' + (plan.flow.length ? plan.flow.reduce(function (a, f) { return a + (f.time || 0); }, 0) + '分钟流程' : '流程待完善'))),
                h('div', { className: 'tai-flex' },
                  h('div', { className: 'tai-score-ring', style: { background: 'conic-gradient(' + scoreColor + ' ' + plan.aiScore + '%, var(--tai-muted) 0)', color: scoreColor } }, plan.aiScore ? plan.aiScore : '—'),
                  h(Button, { variant: 'ghost', size: 'sm', onClick: function () { setOpenId(open ? -1 : plan.id); } }, h(Icon, { name: open ? 'chevD' : 'chevR', size: 14 })))),
              open ? h('div', { className: 'tai-flex', style: { marginTop: 8 } },
                h(Button, { variant: 'outline', size: 'sm', onClick: function () { setEditPlan(Object.assign({}, plan)); } }, h(Icon, { name: 'pencil', size: 12 }), '编辑'),
                h(Button, { variant: 'ghost', size: 'sm', onClick: function () { setDeleteId(plan.id); }, style: { color: 'var(--tai-red)' } }, h(Icon, { name: 'close', size: 12 }), '删除')) : null,
              detail));
        }),
        editModal,
        delDialog);
    }

    function PageSemester(props) {
      const d = props.d;
      const pal = d.palette;
      const classes = [{ key: 'completedClass1', name: '初三(1)班', color: pal.primary }, { key: 'completedClass2', name: '初三(2)班', color: pal.accent }, { key: 'completedClass3', name: '初三(3)班', color: pal.green }];
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '本学期课程', sub: '单元整体规划 · 平行班进度对比' }),
        d.semesterProgress.map(function (u) {
          return h(Card, { key: u.unit, title: u.unit, extra: h(Badge, { variant: 'outline' }, u.totalLessons + ' 课时') },
            h('div', { className: 'tai-space', style: { gap: 10 } },
              classes.map(function (c) {
                const done = u[c.key];
                const pct = Math.round((done / u.totalLessons) * 100);
                return h('div', { key: c.key },
                  h('div', { className: 'tai-between' }, h('span', { className: 'tai-sm', style: { color: c.color, fontWeight: 600 } }, c.name), h('span', { className: 'tai-sm tai-muted' }, done + '/' + u.totalLessons + ' 课时 · ' + pct + '%')),
                  h(Progress, { value: pct, color: c.color, style: { marginTop: 5 } }));
              }),
              h('div', { className: 'tai-flex', style: { flexWrap: 'wrap' } }, u.topics.map(function (t, i) { return h(Chip, { key: i }, t); }))));
        }));
    }

    function PageNews(props) {
      const d = props.d;
      const [openId, setOpenId] = useState(null);
      const pal = d.palette;
      const urg = { high: { label: '重点关注', color: pal.red }, medium: { label: '值得阅读', color: pal.yellow }, low: { label: '一般', color: pal.green } };
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '教育热点', sub: '政策 · 教研 · 教材动态，一键沉淀至知识库', extra: h(Button, { variant: 'outline', size: 'sm' }, h(Icon, { name: 'bookmark', size: 14 }), '已收藏 4 条') }),
        d.news.map(function (item) {
          const open = openId === item.id;
          const u = urg[item.urgency];
          return h('div', { key: item.id, className: 'tai-card' },
            h('div', { className: 'tai-card-b' },
              h('div', { className: 'tai-between' },
                h('div', { className: 'tai-flex' }, h(Badge, { variant: 'secondary' }, item.tag), h(Badge, { className: 'tai-badge-' + item.urgency }, u.label)),
                h(Button, { variant: 'ghost', size: 'sm', onClick: function () { setOpenId(open ? null : item.id); } }, open ? '收起' : '深度解读', h(Icon, { name: open ? 'chevD' : 'chevR', size: 13 }))),
              h('p', { className: 'tai-bold', style: { fontSize: 14.5, marginTop: 8 } }, item.title),
              h('p', { className: 'tai-sm tai-muted', style: { marginTop: 4 } }, item.source + ' · ' + item.date),
              h('p', { className: 'tai-sm', style: { marginTop: 8 } }, item.quickView),
              open ? h('div', { className: 'tai-expand tai-space', style: { gap: 8 } },
                h('p', { className: 'tai-sm' }, item.deepRead),
                h('div', { className: 'tai-sug', style: { background: 'rgba(79,99,210,.06)' } }, h(Icon, { name: 'book', size: 14, style: { color: pal.primary, marginTop: 1 } }), h('span', { className: 'tai-grow' }, item.classConnection)),
                h('div', { className: 'tai-sug', style: { background: 'rgba(63,143,99,.07)' } }, h(Icon, { name: 'pencil', size: 14, style: { color: pal.green, marginTop: 1 } }), h('span', { className: 'tai-grow' }, item.action)),
                h('div', null, h(Button, { variant: 'outline', size: 'sm' }, h(Icon, { name: 'bookmark', size: 13 }), '收藏至知识库'))) : null));
        }));
    }

    function PageCases(props) {
      const d = props.d;
      const [openId, setOpenId] = useState(null);
      const pal = d.palette;
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '优质课例库', sub: '精选可复用教学经验 · 支持复制至我的知识库' }),
        h('div', { className: 'tai-grid2' }, d.lessonCases.map(function (c) {
          const open = openId === c.id;
          return h('div', { key: c.id, className: 'tai-card' },
            h('div', { className: 'tai-card-b' },
              h('div', { className: 'tai-between' },
                h('div', { className: 'tai-flex' }, h('span', { style: { color: pal.yellow, display: 'flex', alignItems: 'center' } }, h(Icon, { name: 'star', size: 14 }), h('b', { style: { marginLeft: 3 } }, c.rating)), h('span', { className: 'tai-sm tai-muted' }, c.views + ' 次浏览')),
                h(Badge, { variant: 'secondary' }, c.subject + ' · ' + c.grade)),
              h('p', { className: 'tai-bold', style: { fontSize: 14.5, marginTop: 8 } }, c.title),
              h('p', { className: 'tai-sm tai-muted', style: { marginTop: 4 } }, c.teacher),
              h('div', { className: 'tai-flex', style: { marginTop: 8, flexWrap: 'wrap' } }, c.tags.map(function (t, i) { return h(Chip, { key: i }, t); })),
              h('p', { className: 'tai-sm', style: { marginTop: 8 } }, c.objective),
              open ? h('div', { className: 'tai-expand tai-space', style: { gap: 8 } },
                h('p', { className: 'tai-sm tai-bold' }, '课堂流程'),
                h('div', { className: 'tai-flow' }, c.flow.map(function (f, i) { return h('span', { key: i, className: 'tai-flow-step' }, h('b', null, (i + 1) + '.' + f.step), f.desc); })),
                h('div', { className: 'tai-note' }, '📊 ' + c.studentEvidence),
                h('div', { className: 'tai-flex' }, h(Badge, { variant: 'outline' }, '适用'), h('span', { className: 'tai-sm' }, c.scope)),
                h('div', { className: 'tai-flex' }, h(Badge, { variant: 'outline' }, '风险'), h('span', { className: 'tai-sm' }, c.risks)),
                h('div', { className: 'tai-flex', style: { flexWrap: 'wrap' } }, c.highlights.map(function (hd, i) { return h(Badge, { key: i, variant: 'green' }, hd); }))) : null,
              h('div', { style: { marginTop: 10 } }, h(Button, { variant: 'outline', size: 'sm', onClick: function () { setOpenId(open ? null : c.id); } }, open ? '收起' : '查看完整课例', h(Icon, { name: open ? 'chevD' : 'chevR', size: 13 })))));
        })));
    }

    function PageKnowledge(props) {
      const d = props.d;
      const [openId, setOpenId] = useState(null);
      const typeMap = { policy: { label: '政策', v: 'primary' }, case: { label: '课例', v: 'green' }, inspiration: { label: '灵感', v: 'purple' } };
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '我的知识库', sub: '长期沉淀个人教学资产 · 政策 / 课例 / 灵感' }),
        d.knowledgeItems.map(function (k) {
          const open = openId === k.id;
          const t = typeMap[k.type];
          return h('div', { key: k.id, className: 'tai-card' },
            h('div', { className: 'tai-card-b' },
              h('div', { className: 'tai-between' },
                h('div', { className: 'tai-flex' }, h(Badge, { variant: t.v }, t.label), h('span', { className: 'tai-sm tai-muted' }, k.source + ' · 收藏于 ' + k.savedAt)),
                h(Button, { variant: 'ghost', size: 'sm', onClick: function () { setOpenId(open ? null : k.id); } }, h(Icon, { name: open ? 'chevD' : 'chevR', size: 14 }))),
              h('p', { className: 'tai-bold', style: { fontSize: 14.5, marginTop: 8 } }, k.title),
              h('div', { className: 'tai-flex', style: { marginTop: 6, flexWrap: 'wrap' } }, k.tags.map(function (t2, i) { return h(Chip, { key: i }, t2); })),
              h('p', { className: 'tai-sm', style: { marginTop: 8, background: 'var(--tai-muted)', padding: 8, borderRadius: 6 } }, k.myNote),
              open ? h('div', { className: 'tai-expand tai-space', style: { gap: 8 } },
                h('div', { className: 'tai-flex' }, h(Badge, { variant: 'outline' }, '适配班级'), h('span', { className: 'tai-sm' }, k.adaptClass)),
                h('div', { className: 'tai-flex' }, h(Badge, { variant: 'outline' }, '复用场景'), h('span', { className: 'tai-sm' }, k.reuseScene)),
                h('div', { className: 'tai-flex' }, h(Badge, { variant: 'outline' }, '风险提示'), h('span', { className: 'tai-sm' }, k.riskNote)),
                h('div', { className: 'tai-flex' }, h(Badge, { variant: 'green' }, '迭代记录'), h('span', { className: 'tai-sm' }, k.iteration))) : null));
        }));
    }

    function buildAiReply(q) {
      let head, points;
      if (q.indexOf('参与') >= 0 || q.indexOf('课堂') >= 0 || q.indexOf('发言') >= 0) {
        head = '根据驾驶舱数据，初三(3)班近3周课堂互动频次下降22%，主动发言学生从14人降至9人。建议：';
        points = ['**改全班提问为小组先讨论再汇报**，每组2-3人，降低个体暴露风险；', '**增加低风险参与机会**：举牌选择（A/B/C）、匿名贴纸等方式；', '今日《背影》课可在"四次背影分析"环节，先写后说、小组分享。'];
      } else if (q.indexOf('成绩') >= 0 || q.indexOf('分数') >= 0 || q.indexOf('平均') >= 0 || q.indexOf('对比') >= 0) {
        head = '结合本学期数据：三个班语文均分为 82 / 78 / 75 分。核心分析：';
        points = ['**初三(3)班** 均分偏低，建议聚焦课堂参与与基础巩固，布置分层作业；', '**初三(2)班** 文言文掌握度不足，建议增加梯度复习任务；', '平行班差距主要在迁移环节，可尝试"方法命名"教学策略。'];
      } else if (q.indexOf('备课') >= 0 || q.indexOf('教案') >= 0 || q.indexOf('《') >= 0 || q.indexOf('提问') >= 0) {
        head = '您的备课中心现有 3 份教案（1 份草稿待完善）。优化建议：';
        points = ['目标改写为可测的"素养导向"表述（如"能说出…"）；', '提问梯度：先整体把握 → 再细节分析 → 后迁移运用；', '课堂预留 5 分钟"方法命名"环节，让学生总结写法。'];
      } else {
        head = '我已读取您的课表、备课记录和学情数据，初步分析如下：';
        points = ['建议优先聚焦**高风险班级**的课堂参与策略；', '可结合备课中心当前教案做针对性调整；', '具体方案需结合本班实际情况由您最终决策。'];
      }
      return { content: head + '\n\n' + points.map(function (p, i) { return (i + 1) + '. ' + p; }).join('\n') + '\n\n如需更详细的分析，请告诉我具体班级或教学环节。' };
    }

    function PageAI(props) {
      const d = props.d, go = props.go, notify = props.notify;
      const [msgs, setMsgs] = useState(d.aiChat);
      const [input, setInput] = useState('');
      const [typing, setTyping] = useState(false);
      const [box, setBox] = useState(null);
      useEffect(function () { if (box) box.scrollTop = box.scrollHeight; }, [msgs, typing, box]);
      const now = function () { return new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }); };
      function send(text) {
        const content = (text !== undefined ? text : input).trim();
        if (!content || typing) return;
        setInput('');
        setMsgs(function (m) { return m.concat([{ id: Date.now(), role: 'user', content: content, time: now() }]); });
        setTyping(true);
        setTimeout(function () {
          const reply = buildAiReply(content);
          setMsgs(function (m) { return m.concat([{ id: Date.now() + 1, role: 'ai', content: reply.content, time: now(), actions: [{ label: '同步至今日待办', type: 'todo' }, { label: '应用到备课', type: 'lesson' }] }]); });
          setTyping(false);
        }, 1100);
      }
      const sources = [
        { label: '个人课表', desc: '今日4节课' },
        { label: '备课中心', desc: '3份教案' },
        { label: '驾驶舱学情', desc: '(3)班预警' },
        { label: '知识库', desc: '4条资产' },
      ];
      const quick = ['初三(3)班课堂参与度持续下滑，怎么调整？', '对比三个班《背影》的教学效果差异', '帮我优化《故乡》的提问梯度设计', '初三(2)班文言文掌握度偏低，给出复习建议'];
      function renderContent(text) {
        const lines = String(text).split('\n');
        return lines.map(function (line, i) {
          if (line.indexOf('**') === 0 && line.lastIndexOf('**') === line.length - 2) {
            return h('p', { key: i, style: { fontWeight: 700, marginTop: 6 } }, line.slice(2, -2));
          }
          const m = line.match(/^(\d+)\./);
          if (m || line.indexOf('- ') === 0) {
            return h('p', { key: i, style: { marginLeft: 12, marginTop: 3 } }, line);
          }
          return line ? h('p', { key: i, style: { marginTop: 3 } }, line) : h('br', { key: i });
        });
      }
      return h('div', { className: 'tai-chat', style: { height: '100%' } },
        h('div', { className: 'tai-chat-head' },
          h('div', { className: 'tai-between' },
            h('div', { className: 'tai-flex' }, h(Icon, { name: 'sparkles', size: 17, style: { color: d.palette.primary } }), h('span', { className: 'tai-bold', style: { fontSize: 16 } }, 'AI 教师助手')),
            h(Badge, { variant: 'green' }, '全数据接入')),
          h('p', { className: 'tai-sm tai-muted', style: { marginTop: 4 } }, '上下文感知 · 融入教学全流程 · 建议一键同步'),
          h('div', { style: { marginTop: 10 } }, sources.map(function (s) { return h('span', { key: s.label, className: 'tai-chat-src' }, h(Icon, { name: 'folder', size: 11 }), s.label, h('span', { className: 'tai-muted' }, s.desc)); }))),
        h('div', { ref: setBox, className: 'tai-chat-body' },
          msgs.length <= 4 ? h('div', null,
            h('p', { className: 'tai-sm tai-muted', style: { marginBottom: 8 } }, '💡 快捷提问：'),
            h('div', { className: 'tai-quick' }, quick.map(function (q) { return h('button', { key: q, onClick: function () { send(q); } }, q); }))) : null,
          msgs.map(function (msg) {
            const mine = msg.role === 'user';
            return h('div', { key: msg.id, className: cx('tai-msg', mine && 'mine') },
              h('div', { className: 'tai-msg-av', style: mine ? { background: 'rgba(79,99,210,.12)', color: d.palette.primary } : { background: d.palette.primary, color: '#fff' } }, mine ? d.teacher.avatar : h(Icon, { name: 'sparkles', size: 13 })),
              h('div', { style: { maxWidth: '76%' } },
                h('div', { className: 'tai-msg-bub' }, renderContent(msg.content)),
                msg.actions ? h('div', { className: 'tai-msg-actions' }, msg.actions.map(function (a) {
                  return h(Button, { key: a.type, variant: 'outline', size: 'sm', onClick: function () { notify('已' + a.label + '，正在跳转…'); go(a.type === 'todo' ? 'today' : a.type === 'lesson' ? 'planning' : 'cockpit'); } }, h(Icon, { name: a.type === 'todo' ? 'list' : a.type === 'lesson' ? 'book' : 'gauge', size: 12 }), a.label);
                })) : null,
                h('p', { className: 'tai-msg-meta' }, msg.time)));
          }),
          typing ? h('div', { className: 'tai-msg' }, h('div', { className: 'tai-msg-av', style: { background: d.palette.primary, color: '#fff' } }, h(Icon, { name: 'sparkles', size: 13 })), h('div', { className: 'tai-typing' }, h('i', null), h('i', null), h('i', null), '正在读取数据并分析…')) : null),
        h('div', { className: 'tai-chat-input' },
          h('div', { className: 'tai-chat-box' },
            h('textarea', { className: 'tai-chat-ta', value: input, placeholder: '提问教学优化、学情分析、班级差异… (Enter 发送)', onChange: function (e) { setInput(e.target.value); }, onKeyDown: function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } } }),
            h(Button, { variant: 'primary', onClick: function () { send(); }, disabled: !input.trim() || typing, style: { height: 46, width: 46, justifyContent: 'center', flexShrink: 0 } }, h(Icon, { name: 'send', size: 16 }))),
          h('p', { className: 'tai-sm tai-muted', style: { textAlign: 'center', marginTop: 8 } }, 'AI 建议仅供参考，教师拥有最终教学决策权 · 数据仅在本设备使用')));
    }

    function PageHomeroom(props) {
      const d = props.d, go = props.go;
      const hh = d.homeroom, pal = d.palette;
      const evType = { task: { label: '任务', color: pal.primary }, meeting: { label: '会议', color: pal.accent }, exam: { label: '考试', color: pal.red } };
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '班级概览', sub: hh.classInfo.name + ' · ' + hh.classInfo.teacher + '老师 · ' + hh.classInfo.year + hh.classInfo.semester, extra: h(Badge, { variant: 'secondary' }, hh.classInfo.classRoom) }),
        h('div', { className: 'tai-grid4' },
          h(StatCard, { label: '学生总数', value: hh.classInfo.studentCount, unit: '人', sub: '男' + hh.classInfo.maleCount + ' / 女' + hh.classInfo.femaleCount, icon: 'users', tint: 'tai-ic-primary', valueColor: pal.primary }),
          h(StatCard, { label: '今日出勤率', value: hh.classKPIs.todayAttendance, unit: '%', sub: '较上周 +0.8%', icon: 'trendUp', tint: 'tai-ic-green', valueColor: pal.green }),
          h(StatCard, { label: '本学期平均分', value: hh.classKPIs.semesterAvgScore, unit: '分', sub: '优秀率 ' + hh.classKPIs.excellentRate + '%', icon: 'chart', tint: 'tai-ic-accent', valueColor: pal.accent }),
          h(StatCard, { label: '未读通知', value: hh.classKPIs.noticeCount, unit: '条', sub: '需及时处理', icon: 'bell', tint: 'tai-ic-red', valueColor: pal.red })),
        h('div', { className: 'tai-grid2', style: { gridTemplateColumns: '1.6fr 1fr' } },
          h(Card, { title: '成绩趋势', extra: h(Button, { variant: 'ghost', size: 'sm', onClick: function () { go('grades'); } }, '详细分析', h(Icon, { name: 'chevR', size: 12 })) },
            h(LineChartSVG, { data: hh.examHistory, series: [{ key: '语文', name: '语文', color: pal.primary }, { key: '数学', name: '数学', color: pal.accent }, { key: '英语', name: '英语', color: pal.green }], yMin: 60, yMax: 95 })),
          h(Card, { title: '近期事务', extra: h(Icon, { name: 'calendar', size: 15, style: { color: 'var(--tai-muted-ink)' } }) },
            h('div', { className: 'tai-list' }, hh.classKPIs.upcomingEvents.map(function (ev, i) {
              const cfg = evType[ev.type];
              const day = ev.date.slice(8, 10);
              const mon = Number(ev.date.slice(5, 7));
              return h('div', { key: i, className: 'tai-li', style: { border: 'none', padding: '6px 2px' } },
                h('div', { style: { textAlign: 'center', width: 34, flexShrink: 0 } }, h('div', { className: 'tai-sm tai-muted' }, mon + '月'), h('div', { style: { fontSize: 17, fontWeight: 700, lineHeight: 1.1 } }, day)),
                h('div', { className: 'tai-grow', style: { borderLeft: '1px solid var(--tai-border)', paddingLeft: 10 } },
                  h('p', { className: 'tai-sm tai-bold' }, ev.event),
                  h(Badge, { variant: 'secondary' }, cfg.label)));
            })))),
        h(Card, { title: '本学期班级健康度' },
          h('div', { className: 'tai-grid4' },
            [{ label: '优秀率', value: hh.classKPIs.excellentRate, color: pal.primary, note: '90分以上' },
             { label: '良好率', value: 54, color: pal.green, note: '80-89分' },
             { label: '中等率', value: 18, color: pal.yellow, note: '70-79分' },
             { label: '待提高率', value: hh.classKPIs.improvementRate, color: pal.red, note: '70分以下' }].map(function (item) {
              return h('div', { key: item.label },
                h('div', { className: 'tai-between' }, h('span', { className: 'tai-sm tai-muted' }, item.label), h('span', { className: 'tai-sm tai-bold' }, item.value + '%')),
                h(Progress, { value: item.value, color: item.color, style: { marginTop: 5 } }),
                h('p', { className: 'tai-sm tai-muted', style: { marginTop: 3 } }, item.note));
            }))),
        h('div', { className: 'tai-grid4' },
          [{ label: '学生列表', icon: 'users', p: 'students', tint: 'tai-ic-primary' }, { label: '成绩录入', icon: 'chart', p: 'grades', tint: 'tai-ic-accent' }, { label: '通知发布', icon: 'bell', p: 'notices', tint: 'tai-ic-green' }, { label: '家校沟通', icon: 'message', p: 'parent', tint: 'tai-ic-purple' }].map(function (q) {
            return h('button', { key: q.p, className: 'tai-card', style: { display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', cursor: 'pointer', border: '1px solid var(--tai-border)', background: 'var(--tai-card)' }, onClick: function () { go(q.p); } },
              h('div', { className: cx('tai-stat-ic', q.tint) }, h(Icon, { name: q.icon, size: 15 })),
              h('span', { className: 'tai-sm tai-bold' }, q.label),
              h(Icon, { name: 'chevR', size: 13, style: { marginLeft: 'auto', color: 'var(--tai-muted-ink)' } }));
          })));
    }

    function PageStudents(props) {
      const d = props.d;
      const [q, setQ] = useState('');
      const [tag, setTag] = useState('全部');
      const hh = d.homeroom;
      const tags = ['全部', '优秀', '良好', '待提高'];
      const list = hh.students.filter(function (s) { return (tag === '全部' || s.tag === tag) && (!q || s.name.indexOf(q) >= 0 || s.studentNo.indexOf(q) >= 0); });
      const tagCls = { 优秀: 'tai-badge-green', 良好: 'tai-badge-secondary', 待提高: 'tai-badge-accent' };
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '学生列表', sub: hh.classInfo.name + ' · 共 ' + hh.students.length + ' 名学生' }),
        h(Card, { flush: true },
          h('div', { className: 'tai-card-h', style: { paddingBottom: 12 } },
            h('div', { className: 'tai-flex', style: { flexWrap: 'wrap' } }, tags.map(function (t) { return h(Button, { key: t, variant: tag === t ? 'primary' : 'ghost', size: 'sm', onClick: function () { setTag(t); } }, t); })),
            h('div', { style: { position: 'relative' } },
              h(Icon, { name: 'search', size: 14, style: { position: 'absolute', left: 10, top: 8, color: 'var(--tai-muted-ink)' } }),
              h('input', { className: 'tai-chat-ta', style: { paddingLeft: 30, minHeight: 32, height: 34, width: 220 }, placeholder: '搜索姓名 / 学号', value: q, onChange: function (e) { setQ(e.target.value); } }))),
          h(Table, { heads: [{ label: '姓名' }, { label: '学号' }, { label: '性别' }, { label: '均分', cls: 'tai-table-c' }, { label: '排名', cls: 'tai-table-c' }, { label: '评价' }, { label: '身高', cls: 'tai-table-c' }, { label: '家长' }, { label: '联系电话' }], rows: list.map(function (s) {
            return { cells: [{ node: h('span', { className: 'tai-bold' }, s.name) }, { node: h('span', { className: 'tai-sm' }, s.studentNo) }, { node: s.gender }, { node: h('span', { style: { fontWeight: 600 } }, s.avgScore), cls: 'tai-table-c' }, { node: s.rank, cls: 'tai-table-c' }, { node: h(Badge, { className: tagCls[s.tag] }, s.tag) }, { node: s.height + 'cm', cls: 'tai-table-c' }, { node: h('span', { className: 'tai-sm' }, s.parentName) }, { node: h('span', { className: 'tai-sm' }, s.parentPhone) }] };
          }) })));
    }

    function PageSeating(props) {
      const d = props.d;
      const hh = d.homeroom;
      const pal = d.palette;
      const cfg0 = d.seating || { rows: 4, cols: 5, seats: [] };
      const ROWS = cfg0.rows, COLS = cfg0.cols;
      const [seats, setSeats] = useState(cfg0.seats.map(function (s) { return Object.assign({}, s); }));
      const [savedSeats, setSavedSeats] = useState(cfg0.seats.map(function (s) { return Object.assign({}, s); }));
      const [selected, setSelected] = useState(null);
      const [dragSrc, setDragSrc] = useState(null);
      const [dragOver, setDragOver] = useState(null);
      const [rulesOpen, setRulesOpen] = useState(false);
      const [config, setConfig] = useState({ genderAlternate: false, heightSort: false, scorePair: false });
      const [showLegend, setShowLegend] = useState(true);
      const [showList, setShowList] = useState(true);
      const notify = props.notify;
      const byId = function (id) { return hh.students.find(function (s) { return s.id === id; }); };
      const isDirty = JSON.stringify(seats) !== JSON.stringify(savedSeats);
      const swap = function (aId, bId) {
        setSeats(function (prev) {
          const a = prev.find(function (x) { return x.id === aId; });
          const b = prev.find(function (x) { return x.id === bId; });
          const aSt = a ? a.studentId : null, bSt = b ? b.studentId : null;
          return prev.map(function (s) {
            if (s.id === aId) return Object.assign({}, s, { studentId: bSt });
            if (s.id === bId) return Object.assign({}, s, { studentId: aSt });
            return s;
          });
        });
      };
      const handleSeatClick = function (seatId) {
        if (dragSrc) return;
        if (!selected) { setSelected(seatId); return; }
        if (selected === seatId) { setSelected(null); return; }
        swap(selected, seatId);
        setSelected(null);
        notify('座位已交换');
      };
      const handleShuffle = function () {
        const occupied = seats.filter(function (s) { return s.studentId !== null; }).map(function (s) { return s.studentId; });
        for (let i = occupied.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const t = occupied[i]; occupied[i] = occupied[j]; occupied[j] = t;
        }
        setSeats(function (prev) {
          const next = prev.map(function (s) { return Object.assign({}, s); });
          const filled = next.filter(function (s) { return s.studentId !== null; });
          filled.forEach(function (s, i) { s.studentId = occupied[i]; });
          return next;
        });
        setSelected(null);
        notify('已随机重新排座');
      };
      const handleSave = function () {
        setSavedSeats(seats.map(function (s) { return Object.assign({}, s); }));
        notify('座位方案已保存');
      };
      const handleReset = function () {
        setSeats(savedSeats.map(function (s) { return Object.assign({}, s); }));
        setSelected(null);
        notify('已恢复至上次保存状态');
      };
      const handleApplyRules = function () {
        const assigned = seats.filter(function (s) { return s.studentId !== null; }).map(function (s) { return s.studentId; });
        let order = assigned.slice();
        if (config.scorePair) {
          const withScore = hh.students.filter(function (s) { return assigned.indexOf(s.id) >= 0; }).sort(function (a, b) { return b.avgScore - a.avgScore; });
          const paired = [];
          let lo = 0, hi = withScore.length - 1;
          while (lo <= hi) {
            if (lo === hi) { paired.push(withScore[lo].id); break; }
            paired.push(withScore[lo].id, withScore[hi].id); lo++; hi--;
          }
          order = paired;
        } else if (config.heightSort) {
          order = hh.students.filter(function (s) { return assigned.indexOf(s.id) >= 0; }).sort(function (a, b) { return a.height - b.height; }).map(function (s) { return s.id; });
        }
        if (config.genderAlternate) {
          const m = [], f = [];
          hh.students.forEach(function (s) { if (assigned.indexOf(s.id) >= 0) { if (s.gender === '男') m.push(s.id); else f.push(s.id); } });
          order = [];
          while (m.length || f.length) { if (m.length) order.push(m.shift()); if (f.length) order.push(f.shift()); }
        }
        setSeats(function (prev) {
          const next = prev.map(function (s) { return Object.assign({}, s, { studentId: null }); });
          order.forEach(function (id, i) { next[i].studentId = id; });
          return next;
        });
        setRulesOpen(false);
        setSelected(null);
        notify('已应用智能排座规则');
      };
      const grid = [];
      for (let r = 0; r < ROWS; r++) {
        const row = [];
        for (let c = 0; c < COLS; c++) {
          row.push(seats.find(function (s) { return s.row === r + 1 && s.col === c + 1; }));
        }
        grid.push(row);
      }
      const assignedCount = seats.filter(function (s) { return s.studentId !== null; }).length;
      const maleCount = seats.filter(function (s) { const st = byId(s.studentId); return st && st.gender === '男'; }).length;
      const femaleCount = seats.filter(function (s) { const st = byId(s.studentId); return st && st.gender === '女'; }).length;
      const ruleMeta = [
        { key: 'genderAlternate', title: '男女隔列', detail: '按行男女交错入座，避免同性别扎堆' },
        { key: 'heightSort', title: '按身高排座', detail: '个子较矮的同学安排在前排，保障视野' },
        { key: 'scorePair', title: '成绩帮扶配对', detail: '按成绩从高到低两两配对，同桌互助学习' },
      ];
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '座位管理', sub: hh.classInfo.name + ' · ' + hh.classInfo.classRoom + ' · ' + ROWS + '排 × ' + COLS + '列', extra: h('div', { className: 'tai-flex' },
          isDirty ? h(Badge, { variant: 'accent' }, '未保存') : null,
          h(Button, { variant: 'outline', size: 'sm', onClick: handleReset }, h(Icon, { name: 'refresh', size: 13 }), '重置'),
          h(Button, { variant: 'outline', size: 'sm', onClick: handleShuffle }, h(Icon, { name: 'refresh', size: 13 }), '随机排座'),
          h(Button, { variant: 'outline', size: 'sm', onClick: function () { setRulesOpen(true); } }, h(Icon, { name: 'sparkles', size: 13 }), '智能排座'),
          h(Button, { variant: 'primary', size: 'sm', onClick: handleSave }, h(Icon, { name: 'check', size: 13 }), '保存方案'))}),
        h('div', { className: 'tai-grid2', style: { gridTemplateColumns: '1fr 260px' } },
          h('div', { className: 'tai-space' },
            (selected && !dragSrc) ? h('div', { className: 'tai-sug', style: { background: 'rgba(224,123,90,.1)', border: '1px solid rgba(224,123,90,.35)' } }, h(Icon, { name: 'arrowR', size: 14, style: { color: pal.accent, marginTop: 1 } }), h('span', { className: 'tai-grow' }, '已选中 ' + selected + '，请点击目标座位完成交换（或再次点击取消）')) : null,
            dragSrc ? h('div', { className: 'tai-sug', style: { background: 'rgba(79,99,210,.1)', border: '1px solid rgba(79,99,210,.35)' } }, h(Icon, { name: 'grid', size: 14, style: { color: pal.primary, marginTop: 1 } }), h('span', { className: 'tai-grow' }, '正在拖拽名牌，拖到目标座位松开完成交换')) : null,
            h('div', { className: 'tai-card', style: { padding: '12px 14px', textAlign: 'center' } }, h('span', { className: 'tai-sm tai-muted' }, '🧑‍🏫 黑板 / 讲台')),
            h('div', { className: 'tai-card', style: { padding: 14 } },
              h('div', { className: 'tai-flex', style: { justifyContent: 'center', marginBottom: 8 } }, Array.from({ length: COLS }).map(function (_, c) { return h('span', { key: c, className: 'tai-sm tai-muted', style: { width: '18%', textAlign: 'center' } }, (c + 1) + '列'); })),
              grid.map(function (row, r) {
                return h('div', { key: r, className: 'tai-flex', style: { alignItems: 'center', marginBottom: 6 } },
                  h('span', { className: 'tai-sm tai-muted', style: { width: 26, textAlign: 'right', marginRight: 6, flexShrink: 0 } }, (r + 1) + '排'),
                  row.map(function (seat) {
                    if (!seat) return h('div', { key: 'gap' + r, style: { flex: 1 } });
                    const st = seat ? byId(seat.studentId) : null;
                    const isSel = selected === seat.id;
                    const isSrc = dragSrc === seat.id;
                    const isOver = dragOver === seat.id;
                    let bg = 'rgba(240,238,233,.5)', bd = '1px dashed rgba(226,222,215,.9)', fg = '#9AA0AF';
                    if (st) { bg = st.gender === '男' ? 'rgba(79,99,210,.08)' : 'rgba(138,92,184,.07)'; bd = '1px solid ' + (st.gender === '男' ? 'rgba(79,99,210,.45)' : 'rgba(138,92,184,.45)'); fg = st.gender === '男' ? pal.primary : pal.purple; }
                    if (isSel) { bd = '2px solid ' + pal.accent; bg = 'rgba(224,123,90,.12)'; }
                    if (isOver && !isSrc) { bd = '2px solid ' + pal.primary; bg = 'rgba(79,99,210,.16)'; }
                    return h('div', { key: seat.id, title: st ? (st.name + '（' + seat.id + '）点击交换 · 拖拽移动') : ('空座 ' + seat.id), draggable: !!st, onClick: function () { handleSeatClick(seat.id); }, onDragStart: function (e) { if (!st) return; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', seat.id); setDragSrc(seat.id); setSelected(null); }, onDragEnter: function (e) { if (dragSrc && dragSrc !== seat.id) setDragOver(seat.id); }, onDragOver: function (e) { if (dragSrc) e.preventDefault(); }, onDrop: function (e) { e.preventDefault(); if (!dragSrc || dragSrc === seat.id) { setDragSrc(null); setDragOver(null); return; } swap(dragSrc, seat.id); setDragSrc(null); setDragOver(null); notify('座位已调整'); }, onDragEnd: function () { setDragSrc(null); setDragOver(null); }, style: { flex: 1, minWidth: 0, marginRight: 6, borderRadius: 8, padding: '6px 2px', textAlign: 'center', cursor: st ? 'grab' : 'default', background: bg, border: bd, opacity: isSrc ? .4 : 1, transform: isSel || isOver ? 'scale(1.04)' : 'none', transition: 'all .15s ease' } },
                      st ? h('div', null,
                        h('div', { style: { width: 22, height: 22, margin: '0 auto', borderRadius: '50%', background: st.gender === '男' ? 'rgba(79,99,210,.2)' : 'rgba(138,92,184,.2)', color: fg, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' } }, st.name.slice(0, 1)),
                        h('div', { style: { marginTop: 2, fontSize: 11, fontWeight: 600, color: '#0E1E3C' } }, st.name),
                        h('div', { className: 'tai-sm tai-muted', style: { fontSize: 9 } }, seat.row + '排' + seat.col + '列'),
                        st.rank <= 3 ? h('div', { style: { fontSize: 12, lineHeight: 1.1 } }, st.rank === 1 ? '🥇' : st.rank === 2 ? '🥈' : '🥉') : null)
                        : h('span', { className: 'tai-sm', style: { fontSize: 10, color: '#9AA0AF' } }, seat.row + '排' + seat.col + '列'));
                  }))
              })),
            h('div', { className: 'tai-card', style: { padding: '10px 14px' } },
              h('button', { className: 'tai-between', style: { width: '100%', border: 0, background: 'transparent', cursor: 'pointer', padding: '4px 0' }, onClick: function () { setShowLegend(!showLegend); } }, h('span', { className: 'tai-sm tai-bold' }, '图例说明'), h(Icon, { name: showLegend ? 'chevD' : 'chevR', size: 13 }))),
            showLegend ? h('div', { className: 'tai-card', style: { padding: '10px 14px' } },
              h('div', { className: 'tai-flex', style: { flexWrap: 'wrap', gap: '10px 14px' } },
                h('span', { className: 'tai-sm tai-muted', style: { display: 'flex', alignItems: 'center', gap: 5 } }, h('i', { style: { width: 14, height: 14, borderRadius: 3, border: '1px solid rgba(79,99,210,.45)', background: 'rgba(79,99,210,.1)', display: 'inline-block' } }), '男生'),
                h('span', { className: 'tai-sm tai-muted', style: { display: 'flex', alignItems: 'center', gap: 5 } }, h('i', { style: { width: 14, height: 14, borderRadius: 3, border: '1px solid rgba(138,92,184,.45)', background: 'rgba(138,92,184,.07)', display: 'inline-block' } }), '女生'),
                h('span', { className: 'tai-sm tai-muted', style: { display: 'flex', alignItems: 'center', gap: 5 } }, h('i', { style: { width: 14, height: 14, borderRadius: 3, border: '1px dashed rgba(226,222,215,.9)', background: 'rgba(240,238,233,.5)', display: 'inline-block' } }), '空座'),
                h('span', { className: 'tai-sm tai-muted' }, '🥇🥈🥉 班级前三名'),
                h('span', { className: 'tai-sm tai-muted' }, '桌面端可直接拖拽 · 点选两次完成交换'))) : null),
          h('div', { className: 'tai-space' },
            h(Card, { title: '座位统计' },
              [[ '已就座', assignedCount, pal.primary ], [ '空座位', ROWS * COLS - assignedCount, '#6E7689' ], [ '男生', maleCount, pal.primary ], [ '女生', femaleCount, pal.purple ]].map(function (item) {
                return h('div', { key: item[0], className: 'tai-between', style: { padding: '4px 0' } }, h('span', { className: 'tai-sm tai-muted' }, item[0]), h('span', { className: 'tai-sm tai-bold', style: { color: item[2] } }, item[1]));
              })),
            h(Card, { title: '学生名单', extra: h(Badge, { variant: 'outline' }, hh.students.length) },
              h('div', { className: 'tai-card-h', style: { padding: '0 0 8px' } },
                h('button', { className: 'tai-between', style: { width: '100%', border: 0, background: 'transparent', cursor: 'pointer', padding: 0 }, onClick: function () { setShowList(!showList); } }, h('span', { className: 'tai-sm tai-bold' }, '就座情况'), h(Icon, { name: showList ? 'chevD' : 'chevR', size: 13 }))),
              showList ? h('div', { style: { maxHeight: 380, overflowY: 'auto' } }, hh.students.map(function (s) {
                const seat = seats.find(function (x) { return x.studentId === s.id; });
                return h('div', { key: s.id, className: 'tai-between', style: { padding: '5px 0' } },
                  h('div', { className: 'tai-flex' }, h('span', { className: 'tai-avatar', style: { width: 20, height: 20, fontSize: 10 } }, s.name.slice(0, 1)), h('span', { className: 'tai-sm' }, s.name), h('span', { className: 'tai-sm tai-muted' }, s.height + 'cm')),
                  h('span', { className: 'tai-sm tai-muted' }, seat ? seat.row + '排' + seat.col + '列' : '未就座'));
              })) : null),
            h(Button, { variant: 'outline', size: 'sm', style: { width: '100%' } }, h(Icon, { name: 'download', size: 13 }), '导出座位表'))),
        rulesOpen ? h('div', { style: { position: 'fixed', inset: 0, background: 'rgba(14,30,60,.4)', zIndex: 9600, display: 'flex', alignItems: 'center', justifyContent: 'center' }, onClick: function () { setRulesOpen(false); } },
          h('div', { className: 'tai-card', style: { width: 430, maxWidth: '94%', padding: 18 }, onClick: function (e) { e.stopPropagation(); } },
            h('div', { className: 'tai-between' }, h('div', { className: 'tai-bold', style: { fontSize: 15 } }, '✨ 智能排座规则'), h('button', { className: 'tai-close', onClick: function () { setRulesOpen(false); } }, h(Icon, { name: 'close', size: 14 }))),
            h('p', { className: 'tai-sm tai-muted', style: { marginTop: 6 } }, '选择一个或多个规则，系统自动为当前班级生成推荐座位方案。'),
            ruleMeta.map(function (r) {
              const active = config[r.key];
              return h('button', { key: r.key, onClick: function () { const nx = Object.assign({}, config); nx[r.key] = !active; setConfig(nx); }, style: { width: '100%', textAlign: 'left', border: active ? '2px solid ' + pal.primary : '1px solid var(--tai-border)', background: active ? 'rgba(79,99,210,.06)' : 'var(--tai-card)', borderRadius: 8, padding: '10px 12px', marginTop: 8, cursor: 'pointer' } },
                h('div', { className: 'tai-flex' }, h('span', { style: { color: active ? pal.primary : '#6E7689', fontWeight: 700, fontSize: 14, width: 18 } }, active ? '☑' : '☐'), h('span', { className: 'tai-bold', style: { fontSize: 13 } }, r.title)),
                h('p', { className: 'tai-sm tai-muted', style: { marginTop: 4, marginLeft: 26 } }, r.detail));
            }),
            h('div', { className: 'tai-flex', style: { marginTop: 14, justifyContent: 'flex-end' } },
              h(Button, { variant: 'outline', size: 'sm', onClick: function () { setRulesOpen(false); } }, '取消'),
              h(Button, { variant: 'primary', size: 'sm', disabled: !(config.genderAlternate || config.heightSort || config.scorePair), onClick: handleApplyRules }, h(Icon, { name: 'sparkles', size: 13 }), '生成方案')))) : null);
    }

    function PageGrades(props) {
      const d = props.d;
      const hh = d.homeroom, pal = d.palette;
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '班级成绩分析', sub: hh.classInfo.year + hh.classInfo.semester + ' · 期末考试' }),
        h('div', { className: 'tai-grid4' },
          h(StatCard, { label: '班级平均分', value: '79.5', unit: '分', icon: 'trendUp', tint: 'tai-ic-primary', valueColor: pal.primary }),
          h(StatCard, { label: '最高分', value: '96', unit: '分', icon: 'target', tint: 'tai-ic-green', valueColor: pal.green }),
          h(StatCard, { label: '最低分', value: '48', unit: '分', icon: 'trendDown', tint: 'tai-ic-accent', valueColor: pal.accent }),
          h(StatCard, { label: '参考人数', value: '45', unit: '人', icon: 'users', tint: 'tai-ic-purple', valueColor: pal.purple })),
        h('div', { className: 'tai-grid2' },
          h(Card, { title: '各科目平均分对比' },
            h(VBarChart, { items: hh.subjectAvgData.map(function (s) { return { label: s.subject, avg: s.avg, min: s.min }; }), series: [{ key: 'avg', name: '平均分', color: pal.primary }, { key: 'min', name: '最低分', color: pal.accent }], base: 40 })),
          h(Card, { title: '成绩分布' },
            h(Donut, { segments: hh.gradeDistribution, unit: '人', center: h('div', null, h('b', null, '45'), '总人数') }))),
        h(Card, { title: '历次考试成绩趋势' },
          h(LineChartSVG, { data: hh.examHistory, series: [{ key: '语文', name: '语文', color: pal.primary }, { key: '数学', name: '数学', color: pal.accent }, { key: '英语', name: '英语', color: pal.green }, { key: '物理', name: '物理', color: pal.yellow }, { key: '化学', name: '化学', color: pal.purple }], yMin: 60, yMax: 95 })),
        h(Card, { title: '学生成绩层次分布' },
          h('div', { className: 'tai-grid4' }, hh.gradeDistribution.map(function (t) {
            const rate = Math.round((t.value / 45) * 100);
            return h('div', { key: t.name },
              h('div', { className: 'tai-between' }, h('span', { className: 'tai-bold', style: { color: t.fill } }, t.value + '人'), h(Badge, { variant: 'outline' }, rate + '%')),
              h(Progress, { value: rate, color: t.fill, style: { marginTop: 6 } }),
              h('p', { className: 'tai-sm tai-muted', style: { marginTop: 4 } }, t.name));
          }))));
    }

    function PageAttendance(props) {
      const d = props.d;
      const hh = d.homeroom, pal = d.palette;
      const today = hh.attendanceRecords.filter(function (r) { return r.date === '2026-08-13'; });
      const count = function (st) { return today.filter(function (r) { return r.status === st; }).length; };
      const rate = Math.round((count('出勤') / today.length) * 1000) / 10;
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '出勤率统计', sub: '本月出勤趋势 · 请假原因分布' }),
        h('div', { className: 'tai-grid4' },
          h(StatCard, { label: '今日出勤', value: count('出勤'), unit: '人', sub: '出勤率 ' + rate + '%', icon: 'check', tint: 'tai-ic-green', valueColor: pal.green }),
          h(StatCard, { label: '迟到', value: count('迟到'), unit: '人', icon: 'clock', tint: 'tai-ic-yellow', valueColor: '#9A7A10' }),
          h(StatCard, { label: '请假', value: count('请假'), unit: '人', icon: 'file', tint: 'tai-ic-accent', valueColor: pal.accent }),
          h(StatCard, { label: '缺勤', value: count('缺勤'), unit: '人', icon: 'alert', tint: 'tai-ic-red', valueColor: pal.red })),
        h('div', { className: 'tai-grid2' },
          h(Card, { title: '月度出勤率趋势' },
            h(LineChartSVG, { data: hh.monthlyAttendance, series: [{ key: 'rate', name: '出勤率%', color: pal.primary }], yMin: 90, yMax: 100 })),
          h(Card, { title: '请假原因分布' },
            h(Donut, { segments: hh.leaveReasons, unit: '次', center: h('div', null, h('b', null, '30'), '请假人次') }))),
        h(Card, { title: '今日考勤明细（前 10 名学生）' },
          h(Table, { heads: [{ label: '姓名' }, { label: '状态' }, { label: '备注' }], rows: today.map(function (r) {
            const v = r.status === '出勤' ? 'green' : r.status === '迟到' ? 'yellow' : r.status === '请假' ? 'accent' : 'red';
            return { cells: [{ node: h('span', { className: 'tai-bold' }, r.studentName) }, { node: h(Badge, { variant: v }, r.status) }, { node: r.note || '—' }] };
          }) })));
    }

    function PageNotices(props) {
      const d = props.d;
      const hh = d.homeroom, pal = d.palette;
      const catCls = { 学校通知: 'tai-badge-primary', 班级通知: 'tai-badge-secondary', 紧急通知: 'tai-badge-red' };
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '通知发布', sub: '学校 / 班级 / 紧急通知 · 已读跟踪', extra: h(Button, { variant: 'primary', size: 'sm' }, h(Icon, { name: 'plus', size: 14 }), '发布通知') }),
        hh.notices.map(function (n) {
          const pct = Math.round((n.readCount / n.totalCount) * 100);
          return h('div', { key: n.id, className: 'tai-card' },
            h('div', { className: 'tai-card-b' },
              h('div', { className: 'tai-between' },
                h('div', { className: 'tai-flex' }, h(Badge, { className: catCls[n.category], variant: 'secondary' }, n.category), n.important ? h(Badge, { variant: 'red' }, '重要') : null),
                h('span', { className: 'tai-sm tai-muted' }, n.publishTime)),
              h('p', { className: 'tai-bold', style: { fontSize: 14.5, marginTop: 8 } }, n.title),
              h('p', { className: 'tai-sm', style: { marginTop: 6, color: 'var(--tai-muted-ink)' } }, n.content),
              h('div', { style: { marginTop: 10 } },
                h('div', { className: 'tai-between' }, h('span', { className: 'tai-sm tai-muted' }, '已读 ' + n.readCount + '/' + n.totalCount), h('span', { className: 'tai-sm', style: { color: pal.primary, fontWeight: 600 } }, pct + '%')),
                h(Progress, { value: pct, color: n.important ? pal.red : pal.primary, style: { marginTop: 5 } }))));
        }));
    }

    function PageMeetings(props) {
      const d = props.d;
      const hh = d.homeroom, pal = d.palette;
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '班会记录', sub: '主题班会 · 参与人员 · 记录归档', extra: h(Button, { variant: 'primary', size: 'sm' }, h(Icon, { name: 'plus', size: 14 }), '新增班会') }),
        hh.classMeetings.map(function (m) {
          return h('div', { key: m.id, className: 'tai-card' },
            h('div', { className: 'tai-card-b' },
              h('div', { className: 'tai-between' },
                h('div', { className: 'tai-flex' },
                  h('div', { style: { width: 36, height: 36, borderRadius: 8, background: 'var(--tai-primary-soft)', color: pal.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 } }, m.date.slice(8, 10)),
                  h('div', null, h('p', { className: 'tai-bold', style: { fontSize: 13.5 } }, m.topic), h('p', { className: 'tai-sm tai-muted' }, m.date + ' · ' + m.duration + ' 分钟'))),
                h(Badge, { variant: 'outline' }, m.recorder)),
              h('p', { className: 'tai-sm', style: { marginTop: 10, color: 'var(--tai-muted-ink)' } }, m.content),
              h('div', { className: 'tai-flex', style: { marginTop: 10 } }, h(Badge, { variant: 'secondary' }, '参与'), h('span', { className: 'tai-sm' }, m.participants))));
        }));
    }

    function PageParent(props) {
      const d = props.d;
      const hh = d.homeroom;
      const typeCls = { 电话: 'tai-badge-primary', 微信: 'tai-badge-green', 面谈: 'tai-badge-accent', 家访: 'tai-badge-purple' };
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '家校沟通', sub: '电话 / 微信 / 面谈 / 家访 · 沟通留痕', extra: h(Button, { variant: 'primary', size: 'sm' }, h(Icon, { name: 'plus', size: 14 }), '新增沟通') }),
        hh.parentComRecords.map(function (r) {
          return h('div', { key: r.id, className: 'tai-card' },
            h('div', { className: 'tai-card-b' },
              h('div', { className: 'tai-between' },
                h('div', { className: 'tai-flex' },
                  h('div', { className: 'tai-avatar', style: { width: 30, height: 30, fontSize: 12 } }, r.studentName.slice(0, 1)),
                  h('div', null, h('p', { className: 'tai-bold', style: { fontSize: 13.5 } }, r.studentName), h('p', { className: 'tai-sm tai-muted' }, r.parentName))),
                h('div', { className: 'tai-flex' }, h(Badge, { className: typeCls[r.type] }, r.type), h('span', { className: 'tai-sm tai-muted' }, r.date + ' · ' + r.duration))),
              h('p', { className: 'tai-sm', style: { marginTop: 10, color: 'var(--tai-muted-ink)' } }, r.summary),
              r.followUp ? h('div', { className: 'tai-sug', style: { marginTop: 8, background: 'rgba(79,99,210,.06)' } }, h(Icon, { name: 'pin', size: 13, style: { color: '#4F63D2', marginTop: 1 } }), h('span', { className: 'tai-grow' }, '跟进：' + r.followUp)) : null));
        }));
    }

    function PageEval(props) {
      const d = props.d;
      const hh = d.homeroom, pal = d.palette;
      const dims = ['学习能力', '纪律表现', '品德素养', '特长发展', '团队协作'];
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '学生评价', sub: '五维素质评价 · 综合得分', extra: h(Badge, { variant: 'secondary' }, hh.classInfo.name) }),
        h('div', { className: 'tai-grid2' }, hh.studentEvals.map(function (e) {
          return h('div', { key: e.studentId, className: 'tai-card' },
            h('div', { className: 'tai-card-b' },
              h('div', { className: 'tai-between' },
                h('div', { className: 'tai-flex' }, h('div', { className: 'tai-avatar' }, e.studentName.slice(0, 1)), h('span', { className: 'tai-bold' }, e.studentName)),
                h('div', { className: 'tai-score-ring', style: { width: 40, height: 40, fontSize: 12, background: 'conic-gradient(' + pal.primary + ' ' + (e.综合得分 / 5) * 100 + '%, var(--tai-muted) 0)', color: pal.primary } }, e.综合得分)),
              h('div', { className: 'tai-space', style: { gap: 6, marginTop: 10 } }, dims.map(function (dim) {
                const v = e[dim];
                return h('div', { key: dim },
                  h('div', { className: 'tai-between' }, h('span', { className: 'tai-sm tai-muted' }, dim), h('span', { className: 'tai-sm tai-bold' }, v + ' / 5')),
                  h(Progress, { value: (v / 5) * 100, style: { marginTop: 3 } }));
              })),
              h('div', { className: 'tai-flex', style: { marginTop: 10, flexWrap: 'wrap' } }, e.strengths.map(function (s, i) { return h(Badge, { key: i, variant: 'green' }, '优势 · ' + s); })),
              h('div', { className: 'tai-flex', style: { marginTop: 6, flexWrap: 'wrap' } }, e.improvements.map(function (s, i) { return h(Badge, { key: i, variant: 'accent' }, '待改进 · ' + s); }))));
        })));
    }

    function PageResources(props) {
      const d = props.d;
      const [type, setType] = useState('全部');
      const hh = d.homeroom;
      const types = ['全部', '教案', '课件', '试卷', '活动方案'];
      const list = hh.resources.filter(function (r) { return type === '全部' || r.type === type; });
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '教学资源库', sub: '教案 · 课件 · 试卷 · 活动方案', extra: h(Button, { variant: 'primary', size: 'sm' }, h(Icon, { name: 'upload', size: 14 }), '上传资源') }),
        h(Card, { flush: true },
          h('div', { className: 'tai-card-h', style: { paddingBottom: 12 } }, h('div', { className: 'tai-flex' }, types.map(function (t) { return h(Button, { key: t, variant: type === t ? 'primary' : 'ghost', size: 'sm', onClick: function () { setType(t); } }, t); }))),
          h(Table, { heads: [{ label: '资源名称' }, { label: '类型' }, { label: '大小', cls: 'tai-table-c' }, { label: '上传时间' }, { label: '上传人' }, { label: '下载', cls: 'tai-table-c' }, { label: '收藏', cls: 'tai-table-c' }], rows: list.map(function (r) {
            const typeCls = { 教案: 'tai-badge-primary', 课件: 'tai-badge-purple', 试卷: 'tai-badge-green', 活动方案: 'tai-badge-accent' };
            return { cells: [{ node: h('div', { className: 'tai-flex' }, h(Icon, { name: 'file', size: 14, style: { color: '#6E7689' } }), h('span', { style: { fontWeight: 500 } }, r.name)) }, { node: h(Badge, { className: typeCls[r.type] }, r.type) }, { node: r.size, cls: 'tai-table-c' }, { node: h('span', { className: 'tai-sm' }, r.uploadTime) }, { node: r.uploader }, { node: h('span', { className: 'tai-flex', style: { gap: 4, justifyContent: 'center' } }, h(Icon, { name: 'download', size: 13 }), r.downloadCount), cls: 'tai-table-c' }, { node: r.favorited ? h(Icon, { name: 'heart', size: 14, style: { color: '#E07B5A' } }) : h('span', { className: 'tai-sm tai-muted' }, '—'), cls: 'tai-table-c' }] };
          }) })));
    }

    function PageFestivals(props) {
      const d = props.d;
      const hh = d.homeroom;
      const stCls = { 草稿: 'tai-badge-outline', 已发布: 'tai-badge-green', 已完成: 'tai-badge-secondary' };
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '节日活动方案', sub: '元旦 · 教师节 · 国庆 · 中秋等主题活动策划', extra: h(Button, { variant: 'primary', size: 'sm' }, h(Icon, { name: 'plus', size: 14 }), '新建方案') }),
        h('div', { className: 'tai-grid2' }, hh.activityPlans.map(function (p) {
          return h('div', { key: p.id, className: 'tai-card' },
            h('div', { className: 'tai-card-b' },
              h('div', { className: 'tai-between' },
                h(Badge, { variant: 'accent' }, p.festival),
                h(Badge, { className: stCls[p.status] }, p.status)),
              h('p', { className: 'tai-bold', style: { fontSize: 14.5, marginTop: 8 } }, p.title),
              h('p', { className: 'tai-sm tai-muted', style: { marginTop: 4 } }, p.date + ' · 主题：' + p.theme),
              h('div', { className: 'tai-flex', style: { marginTop: 8, flexWrap: 'wrap' } }, p.activities.map(function (a, i) { return h(Chip, { key: i }, a); }))));
        })));
    }

    function PageBlackboard(props) {
      const d = props.d;
      const hh = d.homeroom;
      const catCls = { 节日主题: 'tai-badge-accent', 励志语录: 'tai-badge-yellow', 知识科普: 'tai-badge-green', 环保主题: 'tai-badge-green', 安全教育: 'tai-badge-red' };
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '黑板报素材库', sub: '节日 · 励志 · 科普 · 安全等主题图文素材' }),
        h('div', { className: 'tai-grid2' }, hh.blackboardMaterials.map(function (m) {
          return h('div', { key: m.id, className: 'tai-card' },
            h('div', { className: 'tai-card-b' },
              h('div', { className: 'tai-between' },
                h(Badge, { className: catCls[m.category] }, m.category),
                h('span', { className: 'tai-sm tai-muted' }, (m.season ? m.season + ' · ' : '') + m.downloadCount + ' 次下载')),
              h('p', { className: 'tai-bold', style: { fontSize: 14, marginTop: 8 } }, m.title),
              h('p', { className: 'tai-sm', style: { marginTop: 6, color: 'var(--tai-muted-ink)' } }, m.description),
              h('div', { className: 'tai-between', style: { marginTop: 10 } },
                h('div', { className: 'tai-flex', style: { flexWrap: 'wrap' } }, m.tags.map(function (t, i) { return h(Chip, { key: i }, t); })),
                h(Button, { variant: 'outline', size: 'sm' }, h(Icon, { name: 'download', size: 13 }), '下载'))));
        })));
    }

    function PageSemesters(props) {
      const d = props.d;
      const hh = d.homeroom;
      return h('div', { className: 'tai-page tai-space' },
        h(PageHead, { title: '学年学期管理', sub: '学期档案 · 当前学期标识', extra: h(Button, { variant: 'primary', size: 'sm' }, h(Icon, { name: 'plus', size: 14 }), '新增学期') }),
        h(Card, { flush: true },
          h(Table, { heads: [{ label: '学年' }, { label: '学期' }, { label: '起止日期' }, { label: '学生数', cls: 'tai-table-c' }, { label: '平均分', cls: 'tai-table-c' }, { label: '状态' }], rows: hh.semesters.map(function (s) {
            return { cells: [{ node: h('span', { className: 'tai-bold' }, s.year) }, { node: s.name }, { node: h('span', { className: 'tai-sm' }, s.startDate + ' ~ ' + s.endDate) }, { node: s.studentCount + ' 人', cls: 'tai-table-c' }, { node: h('span', { style: { fontWeight: 600 } }, s.avgScore), cls: 'tai-table-c' }, { node: s.isCurrent ? h(Badge, { variant: 'green' }, '当前学期') : h(Badge, { variant: 'outline' }, '已归档') }] };
          }) })));
    }

    // ==================== 导航与外壳 ====================

    const PAGES = {
      today: { title: '今日工作台', sub: '轻量任务看板 · 把握今日节奏', icon: 'dashboard', group: '教学功能', render: PageToday },
      cockpit: { title: '教学驾驶舱', sub: '判断学习是否真正发生', icon: 'gauge', group: '教学功能', render: PageCockpit },
      schedule: { title: '个人课表', sub: '全教学工作流入口', icon: 'calendar', group: '教学功能', render: PageSchedule },
      calendar: { title: '教学日历', sub: '学期重点规划', icon: 'clipboard', group: '教学功能', render: PageCalendar },
      planning: { title: '备课中心', sub: 'AI 辅助校验教案', icon: 'book', group: '教学功能', render: PagePlanning },
      semester: { title: '本学期课程', sub: '平行班进度对比', icon: 'cap', group: '教学功能', render: PageSemester },
      news: { title: '教育热点', sub: '政策与教研动态', icon: 'bulb', group: '教学功能', render: PageNews },
      cases: { title: '优质课例库', sub: '可复用教学经验', icon: 'folder', group: '教学功能', render: PageCases },
      knowledge: { title: '我的知识库', sub: '长期沉淀教学资产', icon: 'bookmark', group: '教学功能', render: PageKnowledge },
      ai: { title: 'AI 教师助手', sub: '建议一键同步', icon: 'bot', group: '教学功能', render: PageAI, badge: 'AI' },
      homeroom: { title: '班级概览', sub: '初三(1)班 · 2025-2026学年下学期', icon: 'dashboard', group: '班主任功能', render: PageHomeroom },
      students: { title: '学生列表', sub: '学生信息管理', icon: 'users', group: '班主任功能', render: PageStudents },
      seating: { title: '座位管理', sub: '座次排位 · 点击交换 / 拖拽调整', icon: 'grid', group: '班主任功能', render: PageSeating },
      eval: { title: '学生评价', sub: '五维素质评价', icon: 'checksquare', group: '班主任功能', render: PageEval },
      grades: { title: '成绩分析', sub: '班级成绩分析', icon: 'chart', group: '班主任功能', render: PageGrades },
      attendance: { title: '出勤率统计', sub: '出勤趋势与原因分布', icon: 'activity', group: '班主任功能', render: PageAttendance },
      notices: { title: '通知发布', sub: '通知与已读跟踪', icon: 'megaphone', group: '班主任功能', render: PageNotices },
      meetings: { title: '班会记录', sub: '主题班会归档', icon: 'booktext', group: '班主任功能', render: PageMeetings },
      parent: { title: '家校沟通', sub: '沟通留痕与跟进', icon: 'message', group: '班主任功能', render: PageParent },
      resources: { title: '教学资源库', sub: '教案课件试卷', icon: 'folder', group: '班主任功能', render: PageResources },
      festivals: { title: '节日活动方案', sub: '主题活动策划', icon: 'gift', group: '班主任功能', render: PageFestivals },
      blackboard: { title: '黑板报素材', sub: '图文素材库', icon: 'newspaper', group: '班主任功能', render: PageBlackboard },
      semesters: { title: '学年学期管理', sub: '学期档案', icon: 'calendar', group: '班主任功能', render: PageSemesters },
    };

    const NAV = [
      { key: 'teaching', label: '教学功能', icon: 'cap', quick: [['today', '今日工作台'], ['cockpit', '教学驾驶舱']], groups: [
        { label: '课程与备课', items: [['schedule', '个人课表'], ['calendar', '教学日历'], ['semester', '本学期课程'], ['planning', '备课中心']] },
        { label: '教学资源', items: [['cases', '优质课例库'], ['knowledge', '我的知识库'], ['news', '教育热点']] },
        { label: '智能助手', items: [['ai', 'AI教师助手']] },
      ] },
      { key: 'homeroom', label: '班主任功能', icon: 'school', quick: [['homeroom', '班级概览']], groups: [
        { label: '学生管理', items: [['students', '学生列表'], ['seating', '座位管理'], ['eval', '学生评价']] },
        { label: '学业考勤', items: [['grades', '成绩分析'], ['attendance', '出勤率统计']] },
        { label: '班级事务', items: [['notices', '通知发布'], ['meetings', '班会记录'], ['parent', '家校沟通']] },
        { label: '活动资源', items: [['resources', '教学资源库'], ['festivals', '节日活动方案'], ['blackboard', '黑板报素材'], ['semesters', '学年学期管理']] },
      ] },
    ];

    function Sidebar(props) {
      const page = props.page, go = props.go, groups = props.groups, toggle = props.toggle, d = props.d;
      const item = function (entry, active) {
        const key = entry[0];
        const meta = PAGES[key];
        return h('button', { key: key, className: cx('tai-nav-item', active && 'active'), onClick: function () { go(key); } },
          h('span', { className: 'tai-ic' }, h(Icon, { name: meta.icon, size: 15 })),
          h('span', { className: 'tai-grow', style: { fontSize: 13 } }, entry[1]),
          meta.badge ? h('span', { className: 'tai-nav-badge' }, meta.badge) : null);
      };
      return h('div', { className: 'tai-sidebar' },
        h('div', { className: 'tai-logo' },
          h('div', { className: 'tai-logo-ic' }, h(Icon, { name: 'cap', size: 17 })),
          h('div', null, h('div', { className: 'tai-logo-name' }, '教师一体化工作台'), h('div', { className: 'tai-logo-sub' }, d.teacher.school))),
        h('nav', { className: 'tai-nav' }, NAV.map(function (g) {
          const open = groups[g.key];
          return h('div', { key: g.key },
            h('button', { className: cx('tai-nav-h', open && 'open'), onClick: function () { toggle(g.key); } },
              h('span', { className: 'tai-ic' }, h(Icon, { name: g.icon, size: 15 })),
              h('span', { className: 'tai-grow' }, g.label),
              h('span', { className: 'tai-chev' }, h(Icon, { name: 'chevD', size: 14 }))),
            open ? h('div', { className: 'tai-nav-inner' },
              g.quick.map(function (q) { return item(q, page === q[0]); }),
              g.groups.map(function (sub) {
                return h('div', { key: sub.label },
                  h('div', { className: 'tai-nav-sub' }, sub.label),
                  sub.items.map(function (q) { return item(q, page === q[0]); }));
              })) : null);
        })),
        h('div', { className: 'tai-user' },
          h('div', { className: 'tai-avatar' }, d.teacher.avatar),
          h('div', { className: 'tai-grow' },
            h('div', { className: 'tai-user-name' }, d.teacher.name),
            h('div', { className: 'tai-user-role' }, d.teacher.subject + '教师 · ' + d.teacher.grade)),
          h('button', { className: 'tai-close', title: '关闭工作台', onClick: props.onClose }, h(Icon, { name: 'logout', size: 14 }))));
    }


    function App() {
      const [open, setOpen] = useState(false);
      const [data, setData] = useState<any>(null);
      const [err, setErr] = useState<string | null>(null);
      const [page, setPage] = useState('today');
      const [groups, setGroups] = useState({ teaching: true, homeroom: true });
      const [toast, setToast] = useState<string | null>(null);

      useEffect(function () {
        // Load embedded data directly (no Host RPC needed)
        setData(defaultData);
      }, []);

      const go = function (p: string) { setPage(p); };
      const notify = function (msg: string) {
        setToast(msg);
        setTimeout(function () { setToast(null); }, 2400);
      };
      const toggle = function (key: string) {
        const next: Record<string, boolean> = {};
        next[key] = !groups[key as keyof typeof groups];
        setGroups(Object.assign({}, groups, next));
      };

      if (!open) {
        return h('div', { className: 'tai-root' },
          h('button', { className: 'tai-fab', onClick: function () { setOpen(true); }, title: '\u6253\u5F00\u6559\u5E08\u5DE5\u4F5C\u53F0' }, h(Icon, { name: 'cap', size: 17 }), '\u6559\u5E08\u5DE5\u4F5C\u53F0'));
      }

      let body;
      if (err) {
        body = h('div', { className: 'tai-splash' }, h(Icon, { name: 'alert', size: 26, style: { color: 'var(--tai-red)' } }), h('p', null, '\u6570\u636E\u52A0\u8F7D\u5931\u8D25\uFF1A' + err));
      } else if (!data) {
        body = h('div', { className: 'tai-splash' }, h('div', { className: 'tai-spin' }), h('p', null, '\u6B63\u5728\u8F7D\u5165\u6559\u5E08\u5DE5\u4F5C\u53F0\u6570\u636E\u2026'));
      } else {
        const meta = PAGES[page];
        const Page = meta.render;
        body = h('div', { className: 'tai-content' }, h('div', { className: 'tai-page' }, h(Page, { d: data, go: go, notify: notify })));
      }

      return h('div', { className: 'tai-root' },
        h('button', { className: 'tai-fab', onClick: function () { setOpen(true); } }, h(Icon, { name: 'cap', size: 17 }), '\u6559\u5E08\u5DE5\u4F5C\u53F0'),
        open ? h('div', { className: 'tai-overlay' },
          h('div', { className: 'tai-shell' },
            h(Sidebar, { d: data, page: page, go: go, groups: groups, toggle: toggle, onClose: function () { setOpen(false); } }),
            h('div', { className: 'tai-main' },
              h('div', { className: 'tai-topbar' },
                h('div', { className: 'tai-crumb' }, data ? data.teacher.school : '', data ? h('span', null, ' / ' + PAGES[page].group) : null, h('b', null, data ? ' / ' + PAGES[page].title : '')),
                h('div', { className: 'tai-topbar-r' },
                  data ? h('span', { className: 'tai-topbar-date' }, data.todayDate) : null,
                  h('button', { className: 'tai-close', title: '\u5173\u95ED', onClick: function () { setOpen(false); } }, h(Icon, { name: 'close', size: 15 })))),
              body))) : null,
        toast ? h('div', { className: 'tai-toast' }, h(Icon, { name: 'check', size: 14 }), toast) : null);
    }

export { App }

