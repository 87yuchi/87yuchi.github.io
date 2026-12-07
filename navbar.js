// 自動判斷目前頁面是在最外層，還是在子資料夾內
const isSubfolder = window.location.pathname.includes('-posts/');
const prefix = isSubfolder ? '../' : '';

document.getElementById('global-header').innerHTML = `
  <div class="nav-container">
    <a href="${prefix}index.html" class="brand">CHIYU</a>
    <ul class="nav-menu">
      <li class="nav-item">
        <a href="${prefix}hiking.html" class="nav-link">登山紀錄 ▾</a>
        <ul class="dropdown-menu">
          <li><a href="${prefix}hiking.html?cat=baiyue">百岳多日縱走</a></li>
          <li><a href="${prefix}hiking.html?cat=dayhike">單日郊山路線</a></li>
        </ul>
      </li>
      <li class="nav-item">
        <a href="${prefix}photography.html" class="nav-link">攝影作品集 ▾</a>
        <ul class="dropdown-menu">
          <li><a href="${prefix}photography.html?cat=portrait">個人寫真</a></li>
          <li><a href="${prefix}photography.html?cat=event">活動紀錄</a></li>
          <li><a href="${prefix}photography.html?cat=stage">舞台攝影</a></li>
        </ul>
      </li>
    </ul>
  </div>
`;
