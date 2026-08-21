/** Teacher workbench CSS — injected at plugin activation. */
export const TAI_STYLES = `.tai-root, .tai-root * { box-sizing: border-box; }
.tai-root {
  --tai-bg: #F8F7F4; --tai-ink: #0E1E3C; --tai-card: #FFFFFF; --tai-primary: #4F63D2;
  --tai-primary-soft: rgba(79,99,210,.09); --tai-primary-line: rgba(79,99,210,.28);
  --tai-accent: #E07B5A; --tai-green: #3F8F63; --tai-yellow: #E3B341; --tai-purple: #8A5CB8; --tai-red: #D64545;
  --tai-muted: #F0EEE9; --tai-muted-ink: #6E7689; --tai-border: #E2DED7; --tai-sidebar: #FAF9F6;
  --tai-radius: 6px; --tai-shadow: 0 1px 3px rgba(14,30,60,.06), 0 1px 2px rgba(14,30,60,.04);
  --tai-shadow-hover: 0 4px 14px rgba(14,30,60,.10);
  font-family: -apple-system, 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif;
  color: var(--tai-ink); font-size: 14px; line-height: 1.55; -webkit-font-smoothing: antialiased;
}
.tai-root h1, .tai-root h2, .tai-root h3 { margin: 0; font-weight: 600; line-height: 1.3; }
.tai-root p { margin: 0; }
.tai-root button { font-family: inherit; }
.tai-root ::-webkit-scrollbar { width: 8px; height: 8px; }
.tai-root ::-webkit-scrollbar-thumb { background: rgba(14,30,60,.16); border-radius: 4px; }
.tai-root ::-webkit-scrollbar-track { background: transparent; }
.tai-fab { position: fixed; right: 22px; bottom: 22px; z-index: 9999; display: flex; align-items: center; gap: 8px; padding: 11px 18px; border-radius: 999px; border: 1px solid var(--tai-primary-line); background: linear-gradient(135deg, #4F63D2, #6B7FCC); color: #fff; font-size: 13px; font-weight: 600; box-shadow: 0 6px 20px rgba(79,99,210,.38); cursor: pointer; pointer-events: auto; transition: transform .12s ease, box-shadow .12s ease; }
.tai-fab:hover { transform: translateY(-2px); box-shadow: 0 9px 26px rgba(79,99,210,.48); }
.tai-overlay { position: fixed; inset: 0; z-index: 9000; background: var(--tai-bg); pointer-events: auto; display: flex; overflow: hidden; animation: taiFade .16s ease-out; }
@keyframes taiFade { from { opacity: 0; } to { opacity: 1; } }
.tai-shell { display: flex; width: 100%; height: 100%; }
.tai-sidebar { width: 238px; flex-shrink: 0; background: var(--tai-sidebar); border-right: 1px solid var(--tai-border); display: flex; flex-direction: column; }
.tai-logo { display: flex; align-items: center; gap: 10px; padding: 16px 16px 14px; border-bottom: 1px solid var(--tai-border); }
.tai-logo-ic { width: 34px; height: 34px; border-radius: 8px; background: linear-gradient(135deg, #4F63D2, #6B7FCC); color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 6px rgba(79,99,210,.3); }
.tai-logo-name { font-size: 13.5px; font-weight: 700; color: var(--tai-ink); line-height: 1.25; }
.tai-logo-sub { font-size: 10.5px; color: var(--tai-muted-ink); }
.tai-nav { flex: 1; overflow-y: auto; padding: 10px; }
.tai-nav-h { width: 100%; display: flex; align-items: center; gap: 8px; padding: 8px; border: 0; background: transparent; border-radius: 6px; font-size: 13px; color: var(--tai-ink); cursor: pointer; text-align: left; margin: 2px 0; }
.tai-nav-h:hover { background: var(--tai-muted); }
.tai-nav-h.open { color: var(--tai-primary); font-weight: 600; background: var(--tai-primary-soft); }
.tai-nav-h .tai-chev { margin-left: auto; color: var(--tai-muted-ink); display: flex; transition: transform .15s ease; }
.tai-nav-h.open .tai-chev { transform: rotate(180deg); color: var(--tai-primary); }
.tai-nav-sub { padding: 6px 8px 4px; font-size: 10.5px; font-weight: 600; color: var(--tai-muted-ink); letter-spacing: .04em; }
.tai-nav-inner { margin: 0 0 6px 8px; padding-left: 8px; border-left: 1px solid var(--tai-border); }
.tai-nav-item { position: relative; width: 100%; display: flex; align-items: center; gap: 8px; padding: 7px 9px; border: 0; background: transparent; border-radius: 6px; font-size: 13px; color: var(--tai-ink); cursor: pointer; text-align: left; margin: 1px 0; transition: background .1s ease; }
.tai-nav-item:hover { background: var(--tai-muted); }
.tai-nav-item.active { background: var(--tai-primary-soft); color: var(--tai-primary); font-weight: 600; }
.tai-nav-item.active::before { content: ''; position: absolute; left: -9px; top: 4px; bottom: 4px; width: 3px; background: var(--tai-primary); border-radius: 0 2px 2px 0; }
.tai-nav-item .tai-ic { color: var(--tai-muted-ink); flex-shrink: 0; }
.tai-nav-item.active .tai-ic { color: var(--tai-primary); }
.tai-nav-badge { margin-left: auto; font-size: 9px; background: var(--tai-primary-soft); color: var(--tai-primary); border-radius: 999px; padding: 1px 6px; font-weight: 600; }
.tai-user { display: flex; align-items: center; gap: 9px; padding: 12px 14px; border-top: 1px solid var(--tai-border); }
.tai-avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--tai-primary-soft); color: var(--tai-primary); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; flex-shrink: 0; }
.tai-user-name { font-size: 12.5px; font-weight: 600; }
.tai-user-role { font-size: 10.5px; color: var(--tai-muted-ink); }
.tai-main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.tai-topbar { height: 52px; flex-shrink: 0; display: flex; align-items: center; gap: 12px; padding: 0 20px; background: rgba(255,255,255,.72); backdrop-filter: blur(6px); border-bottom: 1px solid var(--tai-border); }
.tai-crumb { font-size: 12px; color: var(--tai-muted-ink); }
.tai-crumb b { color: var(--tai-ink); font-weight: 600; }
.tai-topbar-r { margin-left: auto; display: flex; align-items: center; gap: 12px; }
.tai-topbar-date { font-size: 12px; color: var(--tai-muted-ink); }
.tai-close { display: flex; align-items: center; justify-content: center; width: 30px; height: 30px; border-radius: 6px; border: 1px solid var(--tai-border); background: var(--tai-card); color: var(--tai-muted-ink); cursor: pointer; transition: all .12s ease; }
.tai-close:hover { color: var(--tai-red); border-color: rgba(214,69,69,.4); background: rgba(214,69,69,.06); }
.tai-content { flex: 1; overflow-y: auto; padding: 20px 24px 44px; animation: taiPage .16s ease-out; }
@keyframes taiPage { from { opacity: 0; transform: translateX(-4px); } to { opacity: 1; transform: translateX(0); } }
.tai-page { max-width: 1080px; margin: 0 auto; }
.tai-page-head { border-bottom: 1px solid var(--tai-border); padding-bottom: 14px; margin-bottom: 18px; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.tai-page-title { font-size: 21px; font-weight: 700; letter-spacing: .01em; }
.tai-page-sub { font-size: 12.5px; color: var(--tai-muted-ink); margin-top: 4px; }
.tai-card { background: var(--tai-card); border: 1px solid var(--tai-border); border-radius: var(--tai-radius); box-shadow: var(--tai-shadow); overflow: hidden; }
.tai-card-h { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 13px 16px 0; }
.tai-card-title { font-size: 14.5px; font-weight: 600; display: flex; align-items: center; gap: 7px; }
.tai-card-b { padding: 14px 16px 16px; }
.tai-flush { padding: 0; }
.tai-badge { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600; border-radius: 4px; padding: 2px 8px; white-space: nowrap; }
.tai-badge-default { background: var(--tai-primary); color: #fff; }
.tai-badge-outline { background: transparent; border: 1px solid var(--tai-border); color: var(--tai-muted-ink); }
.tai-badge-secondary { background: var(--tai-muted); color: var(--tai-ink); }
.tai-badge-green { background: rgba(63,143,99,.12); color: var(--tai-green); }
.tai-badge-accent { background: rgba(224,123,90,.13); color: var(--tai-accent); }
.tai-badge-red { background: rgba(214,69,69,.11); color: var(--tai-red); }
.tai-badge-yellow { background: rgba(227,179,65,.16); color: #9A7A10; }
.tai-badge-purple { background: rgba(138,92,184,.13); color: var(--tai-purple); }
.tai-btn { display: inline-flex; align-items: center; gap: 6px; border-radius: 6px; border: 1px solid var(--tai-border); background: var(--tai-card); color: var(--tai-ink); font-size: 12.5px; font-weight: 500; padding: 7px 13px; cursor: pointer; transition: all .12s ease; white-space: nowrap; }
.tai-btn:hover { border-color: var(--tai-primary-line); color: var(--tai-primary); }
.tai-btn-primary { background: var(--tai-primary); border-color: var(--tai-primary); color: #fff; }
.tai-btn-primary:hover { background: #4255BE; color: #fff; }
.tai-btn-outline { background: var(--tai-card); border-color: var(--tai-primary-line); color: var(--tai-primary); }
.tai-btn-outline:hover { background: var(--tai-primary-soft); }
.tai-btn-ghost { background: transparent; border-color: transparent; color: var(--tai-muted-ink); }
.tai-btn-ghost:hover { background: var(--tai-muted); color: var(--tai-ink); }
.tai-btn-sm { padding: 4px 10px; font-size: 12px; border-radius: 5px; }
.tai-btn:disabled { opacity: .5; cursor: not-allowed; }
.tai-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.tai-grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.tai-grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
@media (max-width: 1100px) { .tai-grid4 { grid-template-columns: repeat(2, 1fr); } .tai-grid3 { grid-template-columns: 1fr 1fr; } }
@media (max-width: 820px) { .tai-grid2, .tai-grid3, .tai-grid4 { grid-template-columns: 1fr; } }
.tai-space { display: flex; flex-direction: column; gap: 14px; }
.tai-stat-inner { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; padding: 14px 16px; }
.tai-stat-label { font-size: 12px; color: var(--tai-muted-ink); }
.tai-stat-value { font-size: 24px; font-weight: 700; margin-top: 2px; line-height: 1.1; }
.tai-stat-unit { font-size: 12px; font-weight: 500; margin-left: 2px; color: var(--tai-muted-ink); }
.tai-stat-sub { font-size: 11px; color: var(--tai-muted-ink); margin-top: 3px; }
.tai-stat-ic { width: 34px; height: 34px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.tai-ic-primary { background: var(--tai-primary-soft); color: var(--tai-primary); }
.tai-ic-accent { background: rgba(224,123,90,.13); color: var(--tai-accent); }
.tai-ic-green { background: rgba(63,143,99,.12); color: var(--tai-green); }
.tai-ic-red { background: rgba(214,69,69,.11); color: var(--tai-red); }
.tai-ic-purple { background: rgba(138,92,184,.13); color: var(--tai-purple); }
.tai-ic-yellow { background: rgba(227,179,65,.16); color: #9A7A10; }
.tai-progress { height: 6px; border-radius: 3px; background: var(--tai-muted); overflow: hidden; }
.tai-progress-fill { height: 100%; border-radius: 3px; background: var(--tai-primary); transition: width .3s ease; }
.tai-chip { display: inline-flex; align-items: center; font-size: 11px; color: var(--tai-muted-ink); background: var(--tai-muted); border-radius: 4px; padding: 2px 8px; white-space: nowrap; }
.tai-list { display: flex; flex-direction: column; gap: 8px; }
.tai-li { display: flex; align-items: flex-start; gap: 10px; padding: 10px 12px; border: 1px solid var(--tai-border); border-radius: 6px; background: var(--tai-card); }
.tai-li.click { cursor: pointer; transition: box-shadow .12s ease; }
.tai-li.click:hover { box-shadow: var(--tai-shadow-hover); }
.tai-table-wrap { overflow-x: auto; }
.tai-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
.tai-table th { text-align: left; font-weight: 600; color: var(--tai-muted-ink); font-size: 11.5px; padding: 9px 12px; border-bottom: 1px solid var(--tai-border); white-space: nowrap; background: rgba(240,238,233,.5); }
.tai-table td { padding: 9px 12px; border-bottom: 1px solid rgba(226,222,215,.55); white-space: nowrap; }
.tai-table tbody tr:hover td { background: rgba(79,99,210,.03); }
.tai-table tbody tr:last-child td { border-bottom: 0; }
.tai-legend { display: flex; flex-wrap: wrap; gap: 14px; padding: 8px 2px 0; }
.tai-legend-item { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--tai-muted-ink); }
.tai-legend-item i { width: 9px; height: 9px; border-radius: 2px; display: inline-block; }
.tai-gbar-flex { display: flex; align-items: flex-end; gap: 18px; padding: 4px 4px 0; }
.tai-gbar-group { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; }
.tai-gbar-col { display: flex; flex-direction: column; align-items: center; gap: 3px; width: 100%; }
.tai-gbar-track { width: 100%; max-width: 46px; display: flex; align-items: flex-end; justify-content: center; }
.tai-gbar-bar { width: 70%; max-width: 26px; border-radius: 3px 3px 0 0; transition: height .3s ease; min-height: 2px; }
.tai-gbar-num { font-size: 10.5px; font-weight: 600; }
.tai-gbar-cat { font-size: 12px; font-weight: 600; color: var(--tai-ink); margin-top: 2px; }
.tai-donut-row { display: flex; align-items: center; gap: 26px; flex-wrap: wrap; }
.tai-donut { border-radius: 50%; position: relative; flex-shrink: 0; }
.tai-donut-hole { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); border-radius: 50%; background: var(--tai-card); display: flex; align-items: center; justify-content: center; }
.tai-donut-center { text-align: center; font-size: 11px; color: var(--tai-muted-ink); }
.tai-donut-center b { display: block; font-size: 20px; color: var(--tai-ink); font-weight: 700; }
.tai-donut-legend { display: flex; flex-direction: column; gap: 8px; }
.tai-donut-li { display: flex; align-items: center; gap: 8px; font-size: 12px; }
.tai-donut-li i { width: 9px; height: 9px; border-radius: 2px; }
.tai-donut-name { color: var(--tai-muted-ink); }
.tai-donut-val { margin-left: auto; font-weight: 600; }
.tai-tabs { display: inline-flex; background: var(--tai-muted); border-radius: 7px; padding: 3px; gap: 2px; }
.tai-tab { border: 0; background: transparent; padding: 6px 14px; border-radius: 5px; font-size: 12.5px; color: var(--tai-muted-ink); cursor: pointer; transition: all .12s ease; }
.tai-tab.on { background: var(--tai-card); color: var(--tai-primary); font-weight: 600; box-shadow: var(--tai-shadow); }
.tai-sch-wrap { overflow-x: auto; }
.tai-sch { border-collapse: separate; border-spacing: 0; width: 100%; min-width: 760px; font-size: 12px; }
.tai-sch th { padding: 8px; font-size: 11.5px; font-weight: 600; color: var(--tai-muted-ink); border-bottom: 1px solid var(--tai-border); }
.tai-sch td { border: 1px solid var(--tai-border); padding: 5px; vertical-align: top; width: 17%; }
.tai-sch .tai-sch-period { width: 15%; background: rgba(240,238,233,.55); }
.tai-sch-cell { border-radius: 4px; padding: 5px 7px; height: 100%; min-height: 44px; }
.tai-sch-sub { font-size: 12px; font-weight: 700; }
.tai-sch-cls { font-size: 10.5px; margin-top: 2px; opacity: .85; }
.tai-sch-tit { font-size: 10.5px; margin-top: 2px; }
.tai-sch-loc { font-size: 10px; margin-top: 2px; opacity: .75; }
.tai-cal { width: 100%; border-collapse: separate; border-spacing: 3px; table-layout: fixed; }
.tai-cal th { font-size: 11px; color: var(--tai-muted-ink); font-weight: 600; padding: 4px; }
.tai-cal td { height: 52px; border: 1px solid var(--tai-border); border-radius: 5px; vertical-align: top; padding: 3px 5px; font-size: 11.5px; cursor: pointer; transition: background .1s ease; }
.tai-cal td:hover { background: var(--tai-muted); }
.tai-cal td.blank { border-color: transparent; cursor: default; background: transparent; }
.tai-cal td.blank:hover { background: transparent; }
.tai-cal td.today { border-color: var(--tai-primary); box-shadow: inset 0 0 0 1px var(--tai-primary); }
.tai-cal td.sel { background: var(--tai-primary-soft); }
.tai-cal .d { font-weight: 600; font-size: 11.5px; }
.tai-cal .dots { display: flex; gap: 3px; margin-top: 2px; flex-wrap: wrap; }
.tai-cal .dot { width: 7px; height: 7px; border-radius: 50%; }
.tai-chat { display: flex; flex-direction: column; height: 100%; }
.tai-chat-head { padding: 14px 18px; border-bottom: 1px solid var(--tai-border); background: var(--tai-card); }
.tai-chat-src { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; background: var(--tai-primary-soft); border: 1px solid var(--tai-primary-line); color: var(--tai-primary); border-radius: 999px; padding: 3px 10px; margin: 0 6px 6px 0; }
.tai-chat-body { flex: 1; overflow-y: auto; padding: 16px 18px; display: flex; flex-direction: column; gap: 14px; }
.tai-msg { display: flex; gap: 10px; }
.tai-msg.mine { flex-direction: row-reverse; }
.tai-msg-av { width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; margin-top: 2px; }
.tai-msg-bub { max-width: 76%; padding: 10px 13px; border-radius: 9px; font-size: 13px; line-height: 1.6; }
.tai-msg.ai .tai-msg-bub { background: var(--tai-card); border: 1px solid var(--tai-border); box-shadow: var(--tai-shadow); }
.tai-msg.mine .tai-msg-bub { background: var(--tai-primary); color: #fff; }
.tai-msg-meta { font-size: 10.5px; color: var(--tai-muted-ink); margin-top: 4px; }
.tai-msg-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.tai-quick { display: flex; flex-wrap: wrap; gap: 8px; }
.tai-quick button { font-size: 11.5px; background: var(--tai-card); border: 1px solid var(--tai-border); color: var(--tai-muted-ink); border-radius: 999px; padding: 5px 12px; cursor: pointer; transition: all .12s ease; }
.tai-quick button:hover { color: var(--tai-primary); border-color: var(--tai-primary-line); background: var(--tai-primary-soft); }
.tai-chat-input { padding: 12px 18px 14px; border-top: 1px solid var(--tai-border); background: var(--tai-card); }
.tai-chat-box { display: flex; gap: 8px; align-items: flex-end; }
.tai-chat-ta { flex: 1; border: 1px solid var(--tai-border); border-radius: 8px; padding: 9px 12px; font-size: 13px; font-family: inherit; resize: none; min-height: 46px; max-height: 110px; outline: none; background: var(--tai-card); color: var(--tai-ink); }
.tai-chat-ta:focus { border-color: var(--tai-primary); box-shadow: 0 0 0 2px var(--tai-primary-soft); }
.tai-typing { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--tai-muted-ink); padding: 9px 13px; background: var(--tai-card); border: 1px solid var(--tai-border); border-radius: 9px; width: fit-content; }
.tai-typing i { width: 5px; height: 5px; border-radius: 50%; background: var(--tai-primary); display: inline-block; animation: taiBlink 1s infinite; }
.tai-typing i:nth-child(2) { animation-delay: .15s; }
.tai-typing i:nth-child(3) { animation-delay: .3s; }
@keyframes taiBlink { 0%, 70%, 100% { opacity: .25; } 35% { opacity: 1; } }
.tai-toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); z-index: 9500; background: var(--tai-ink); color: #fff; font-size: 12.5px; padding: 10px 18px; border-radius: 8px; box-shadow: 0 6px 20px rgba(0,0,0,.25); display: flex; align-items: center; gap: 8px; pointer-events: auto; animation: taiToast .2s ease-out; }
@keyframes taiToast { from { opacity: 0; transform: translate(-50%, 8px); } to { opacity: 1; transform: translate(-50%, 0); } }
.tai-splash { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; color: var(--tai-muted-ink); }
.tai-spin { width: 30px; height: 30px; border-radius: 50%; border: 3px solid var(--tai-border); border-top-color: var(--tai-primary); animation: taiSpin .8s linear infinite; }
@keyframes taiSpin { to { transform: rotate(360deg); } }
.tai-expand { margin-top: 10px; padding-top: 10px; border-top: 1px dashed var(--tai-border); }
.tai-muted { color: var(--tai-muted-ink); }
.tai-sm { font-size: 11.5px; }
.tai-bold { font-weight: 700; }
.tai-flex { display: flex; align-items: center; gap: 8px; }
.tai-between { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.tai-grow { flex: 1; min-width: 0; }
.tai-note { background: var(--tai-muted); border-radius: 6px; padding: 9px 12px; font-size: 12px; color: var(--tai-muted-ink); }
.tai-sug { display: flex; gap: 8px; align-items: flex-start; padding: 8px 10px; border-radius: 6px; font-size: 12px; }
.tai-flow { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.tai-flow-step { display: inline-flex; align-items: center; gap: 6px; background: var(--tai-muted); border-radius: 6px; padding: 5px 9px; font-size: 11.5px; }
.tai-flow-step b { color: var(--tai-primary); }
.tai-score-ring { width: 46px; height: 46px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; flex-shrink: 0; }
.tai-divider { height: 1px; background: var(--tai-border); margin: 10px 0; }
.tai-table-c { text-align: center; }
.tai-av-mine { background: rgba(79,99,210,.12); }
.tai-av-ai { background: var(--tai-primary); }
.tai-ai-btn { display: inline-flex; align-items: center; gap: 4px; border: 1px solid var(--tai-primary-line); background: var(--tai-primary-soft); color: var(--tai-primary); border-radius: 5px; padding: 3px 8px; font-size: 11.5px; font-weight: 600; cursor: pointer; transition: all .12s ease; white-space: nowrap; }
.tai-ai-btn:hover { background: var(--tai-primary); color: #fff; border-color: var(--tai-primary); }
.tai-ai-btn:disabled { opacity: .5; cursor: not-allowed; background: var(--tai-primary-soft); color: var(--tai-primary); }
.tai-ai-btn svg { flex-shrink: 0; }
.tai-field { display: flex; flex-direction: column; gap: 5px; }
.tai-field-label { font-size: 12.5px; font-weight: 600; color: var(--tai-ink); }
.tai-field-row { display: flex; align-items: flex-start; gap: 8px; }
.tai-input { flex: 1; border: 1px solid var(--tai-border); border-radius: 6px; padding: 8px 11px; font-size: 13px; font-family: inherit; color: var(--tai-ink); background: var(--tai-card); outline: none; transition: border-color .12s ease, box-shadow .12s ease; }
.tai-input:focus { border-color: var(--tai-primary); box-shadow: 0 0 0 2px var(--tai-primary-soft); }
.tai-textarea { flex: 1; border: 1px solid var(--tai-border); border-radius: 6px; padding: 8px 11px; font-size: 13px; font-family: inherit; color: var(--tai-ink); background: var(--tai-card); outline: none; resize: vertical; min-height: 60px; transition: border-color .12s ease, box-shadow .12s ease; }
.tai-textarea:focus { border-color: var(--tai-primary); box-shadow: 0 0 0 2px var(--tai-primary-soft); }
.tai-textarea-wrap { position: relative; }
.tai-textarea-wrap .tai-ai-btn { position: absolute; top: 5px; right: 5px; }
.tai-modal-bg { position: fixed; inset: 0; z-index: 9800; background: rgba(14,30,60,.35); display: flex; align-items: center; justify-content: center; animation: taiFade .12s ease-out; }
.tai-modal { background: var(--tai-card); border-radius: 10px; box-shadow: 0 12px 40px rgba(14,30,60,.18); width: 90%; max-width: 580px; max-height: 85vh; display: flex; flex-direction: column; }
.tai-modal-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 16px 20px 0; }
.tai-modal-title { font-size: 16px; font-weight: 700; }
.tai-modal-body { padding: 14px 20px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 14px; }
.tai-modal-foot { display: flex; align-items: center; justify-content: flex-end; gap: 10px; padding: 12px 20px 16px; border-top: 1px solid var(--tai-border); }
.tai-flow-edit { border: 1px solid var(--tai-border); border-radius: 6px; padding: 10px 12px; display: flex; flex-direction: column; gap: 10px; }
.tai-flow-edit-row { display: flex; align-items: center; gap: 8px; }
.tai-flow-edit-row .tai-input { flex: none; width: 80px; }
.tai-flow-edit-row .tai-textarea { flex: 1; min-height: 32px; }
.tai-flow-edit-row .tai-input-sm { width: 52px; text-align: center; }
.tai-ai-spin { display: inline-block; width: 12px; height: 12px; border: 2px solid var(--tai-primary-line); border-top-color: var(--tai-primary); border-radius: 50%; animation: taiSpin .6s linear infinite; }
`;
