<template>
    <!-- 文章列表：文字区左 + 缩略图右（内容暂为静态演示，待接入后端后 v-for 渲染） -->
    <ul class="m-posts">
        <li class="u-item">
            <div class="u-line"></div>
            <div class="u-info">
                <a
                    href="https://www.fuuuy.cn/archives/1059.html"
                    class="u-title"
                    title="【笔记】反向代理的坑"
                    rel="noopener noreferrer"
                >
                    <span class="u-badge">置顶</span>
                    <span class="u-txt">【笔记】反向代理的坑</span>
                </a>
                <a
                    class="u-abstract"
                    href="https://www.fuuuy.cn/archives/1059.html"
                    title="文章摘要"
                    rel="noopener noreferrer"
                >在本地搭建的兰空图床，使用内网穿透后，可以使用ip+端口正常访问，但是存在https和http混用，导致网页端显示异常且报错，所以请教了AI模型，给出了反代配置如下
                    ![mqrpwzsg.png](https://pic.fuuuy.cn/i/2026/06/24/6a3b7f22e0ad0.png)
                    ```php #PROXY-START/ location ^~ / { proxy_pass
                    http://81.68.192.192:9090; proxy_set_header Host $host;
                    proxy_set_header X-Real-IP $remote_addr; proxy_set_header
                    X-Forwarded-For $proxy_add_x_forwarded_for; proxy_set_header
                    X-Forwarded-Proto $scheme; # 新增 proxy_set_header X-Forwarded-Host
                    $host; # 新增 proxy_set_header X-Forwarded-Port 443; # 新增
                    proxy_set_header X-Forwarded-Scheme https; # 新增
                    REMOTE-HOST $remote_addr; proxy_set_header Upgrade $http_upgrade;
                    proxy_set_header Connection $connection_upgrade; proxy_http_version
                    1.1; # proxy_hide_header Upgrade; # 关键：修复混合内容
                    proxy_set_header Accept-Encoding ""; # 禁用压缩以便替换
                    sub_filter_once off; sub_filter_types text/html text/css
                    application/javascript application/json; sub_filter
                    'http://pic.fuuuy.cn' 'https://pic.fuuuy.cn'; sub_filter
                    'http://$host' 'https://$host'; sub_filter 'href="http://'
                    'href="https://'; sub_filter 'src="http://' 'src="https://';
                    sub_filter 'action="http://' 'action="https://'; sub_filter
                    'url("http://' 'url("https://'; sub_filter "url('http://"
                    "url('https://"; sub_filter '\"http://' '\"https://'; sub_filter
                    "'http://" "'https://"; sub_filter 'https://https://' 'https://';
                    add_header X-Cache $upstream_cache_status; #Set Nginx Cache set
                    $static_filelr9SU9OZ 0; if ( $uri ~*
                    "\.(gif|png|jpg|css|js|woff|woff2)$" ) { set $static_filelr9SU9OZ 1;
                    expires 1m; } if ( $static_filelr9SU9OZ = 0 ) { add_header
                    Cache-Control no-cache; } } #PROXY-END/ ```</a
                >
                <div class="u-meta">
                    <ul class="u-items">
                        <li>2026年01月16日</li>
                        <li>347 阅读</li>
                        <li>3 评论</li>
                        <li>3 点赞</li>
                    </ul>
                    <div class="u-cate">
                        <svg
                            class="u-icon"
                            viewBox="0 0 1024 1024"
                            xmlns="http://www.w3.org/2000/svg"
                            width="15"
                            height="15"
                        >
                            <path
                                d="M512.2 564.743a76.818 76.818 0 0 1-30.973-6.508L108.224 393.877c-26.105-11.508-42.56-35.755-42.927-63.272-.384-27.44 15.356-52.053 41.042-64.232l373.004-176.74c20.591-9.737 45.16-9.755 65.75.017L917.68 266.39c25.668 12.188 41.39 36.792 41.024 64.231-.384 27.5-16.821 51.73-42.908 63.237l-372.57 164.377a77.18 77.18 0 0 1-31.025 6.508zM139.843 329.592l370.213 163.241c1.291.56 3.018.567 4.345-.009l369.758-163.128-369.706-175.464v-.01c-1.326-.628-3.158-.636-4.502 0l-370.108 175.37zm748.015 1.858h.175-.175zM512.376 941.674c-10.348 0-20.8-2.32-30.537-6.997L121.05 778.624c-18.113-7.834-26.454-28.87-18.62-46.983 7.835-18.112 28.862-26.488 46.993-18.61l362.08 156.629 345.26-156.366c17.939-8.166 39.14-.253 47.324 17.746 8.166 17.964.227 39.157-17.729 47.324l-344.51 156.61c-9.196 4.449-19.281 6.7-29.471 6.7z"
                                fill="currentColor"
                            />
                            <path
                                d="M871.563 515.449L511.81 671.775 152.358 515.787v73.578a34.248 34.248 0 0 0 20.76 31.48l301.518 129.19c11.806 5.703 24.499 8.546 37.175 8.546s25.367-2.843 37.174-8.546L850.82 620.534a34.248 34.248 0 0 0 20.744-31.474V515.45z"
                                fill="#ff6a18"
                            />
                        </svg>
                        <a
                            class="u-link"
                            rel="noopener noreferrer"
                            href="https://www.fuuuy.cn/category/program/"
                        >程序代码</a
                        >
                    </div>
                </div>
            </div>

            <a
                href="https://www.fuuuy.cn/archives/1059.html"
                class="u-thumb"
                title="【笔记】反向代理的坑"
                rel="noopener noreferrer"
            >
                <img
                    src="https://pic.fuuuy.cn/i/2026/06/24/6a3b7f22e0ad0.png"
                    alt="【笔记】反向代理的坑"
                />
                <time datetime="2026-01-16">2026-01-16</time>
                <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                    <path
                        d="M903.93 107.306H115.787c-51.213 0-93.204 42.505-93.204 93.72V825.29c0 51.724 41.99 93.717 93.717 93.717h788.144c51.72 0 93.717-41.993 93.717-93.717V201.025c-.512-51.214-43.017-93.719-94.23-93.719zm-788.144 64.527h788.657c16.385 0 29.704 13.316 29.704 29.704v390.229L760.54 402.285c-12.805-13.828-30.217-21.508-48.14-19.971-17.924 1.02-34.821 10.754-46.602 26.114l-172.582 239.16-87.06-85.52c-12.29-11.783-27.654-17.924-44.039-17.924-16.39.508-31.755 7.676-43.53 20.48L86.595 821.705V202.05c-1.025-17.416 12.804-30.73 29.191-30.217zm788.145 683.674H141.906l222.255-245.82 87.06 86.037c12.8 12.807 30.212 18.95 47.115 17.417 17.41-1.538 33.797-11.266 45.063-26.118l172.584-238.647 216.111 236.088 2.051-1.54V825.8c.509 16.39-13.315 29.706-30.214 29.706zm0 0"
                    />
                    <path
                        d="M318.072 509.827c79.89 0 144.417-65.037 144.417-144.416 0-79.378-64.527-144.925-144.417-144.925-79.891 0-144.416 64.527-144.416 144.412 0 79.892 64.525 144.93 144.416 144.93zm0-225.327c44.553 0 80.912 36.362 80.912 80.91 0 44.557-35.847 81.43-80.912 81.43-45.068 0-80.916-36.36-80.916-80.915 0-44.556 36.872-81.425 80.916-81.425zm0 0"
                    />
                </svg>
            </a>
        </li>

        <li class="u-item">
            <div class="u-line"></div>
            <div class="u-info">
                <a
                    href="https://www.fuuuy.cn/archives/986.html"
                    class="u-title"
                    title="【原创】【教程】群晖搭建typecho并开启地址重写功能"
                    rel="noopener noreferrer"
                >
                    <span class="u-badge">置顶</span>
                    <span class="u-txt">【原创】【教程】群晖搭建typecho并开启地址重写功能</span>
                </a>
                <a
                    class="u-abstract"
                    href="https://www.fuuuy.cn/archives/986.html"
                    title="文章摘要"
                    rel="noopener noreferrer"
                >## 一、搭建typecho程序 搭建教程先按下不表 ## 二、开启伪静态功能 ###
                    1、Apache 环境开启伪静态
                    在网站根目录下的.htaccess文件中添加代码，如没有该文件，则先创建：
                    ```javascript RewriteEngine On RewriteBase / RewriteCond
                    %{REQUEST_FILENAME} !-f RewriteCond %{REQUEST_FILENAME} !-d
                    RewriteRule ^(.*)$ index.php [L,E=PATH_INFO:$1] ``` ### 2、Nginx
                    环境开启伪静态 群晖的Nginx配置文件在 `/etc/nginx/sites-enabled`
                    文件夹里面，但是具体文件名为乱码显示
                    ![mqrpz861.png](https://pic.fuuuy.cn/i/2026/06/24/6a3b7f8aa47fd.png)
                    可以直接ssh获取文件夹列表，再一个一个打开找到后修改
                    亦可以使用我之前的教程获取root权限后使用WinSCP打开后修改
                    在相应的文件里 `server ` 内部添加一下代码 ```php #地址重写 if (-f
                    $request_filename/index.html){ rewrite (.*) $1/index.html break; } if
                    (-f $request_filename/index.php){ rewrite (.*) $1/index.php; } if
                    (!-f $request_filename){ rewrite (.*) /index.php; } ```
                    保存后进入网站刷新即可 ## 三、开启地址重写 直接进入
                    设置-永久链接，改成如下图所示
                    ![mqrpyg3m.png](https://pic.fuuuy.cn/i/2026/06/24/6a3b7f22e0ad0.png)
                    可能会提示检测失败，直接勾选再保存即可
                    ![mqrpyke3.png](https://pic.fuuuy.cn/i/2026/06/24/6a3b7f6bc81dd.png)</a
                >
                <div class="u-meta">
                    <ul class="u-items">
                        <li>2024年08月09日</li>
                        <li>714 阅读</li>
                        <li>3 评论</li>
                        <li>6 点赞</li>
                    </ul>
                    <div class="u-cate">
                        <svg
                            class="u-icon"
                            viewBox="0 0 1024 1024"
                            xmlns="http://www.w3.org/2000/svg"
                            width="15"
                            height="15"
                        >
                            <path
                                d="M512.2 564.743a76.818 76.818 0 0 1-30.973-6.508L108.224 393.877c-26.105-11.508-42.56-35.755-42.927-63.272-.384-27.44 15.356-52.053 41.042-64.232l373.004-176.74c20.591-9.737 45.16-9.755 65.75.017L917.68 266.39c25.668 12.188 41.39 36.792 41.024 64.231-.384 27.5-16.821 51.73-42.908 63.237l-372.57 164.377a77.18 77.18 0 0 1-31.025 6.508zM139.843 329.592l370.213 163.241c1.291.56 3.018.567 4.345-.009l369.758-163.128-369.706-175.464v-.01c-1.326-.628-3.158-.636-4.502 0l-370.108 175.37zm748.015 1.858h.175-.175zM512.376 941.674c-10.348 0-20.8-2.32-30.537-6.997L121.05 778.624c-18.113-7.834-26.454-28.87-18.62-46.983 7.835-18.112 28.862-26.488 46.993-18.61l362.08 156.629 345.26-156.366c17.939-8.166 39.14-.253 47.324 17.746 8.166 17.964.227 39.157-17.729 47.324l-344.51 156.61c-9.196 4.449-19.281 6.7-29.471 6.7z"
                                fill="currentColor"
                            />
                            <path
                                d="M871.563 515.449L511.81 671.775 152.358 515.787v73.578a34.248 34.248 0 0 0 20.76 31.48l301.518 129.19c11.806 5.703 24.499 8.546 37.175 8.546s25.367-2.843 37.174-8.546L850.82 620.534a34.248 34.248 0 0 0 20.744-31.474V515.45z"
                                fill="#ff6a18"
                            />
                        </svg>
                        <a
                            class="u-link"
                            rel="noopener noreferrer"
                            href="https://www.fuuuy.cn/category/course/"
                        >技术教程</a
                        >
                    </div>
                </div>
            </div>

            <a
                href="https://www.fuuuy.cn/archives/986.html"
                class="u-thumb"
                title="【原创】【教程】群晖搭建typecho并开启地址重写功能"
                rel="noopener noreferrer"
            >
                <img
                    src="https://pic.fuuuy.cn/i/2026/06/24/6a3b7f8aa47fd.png"
                    alt="【原创】【教程】群晖搭建typecho并开启地址重写功能"
                />
                <time datetime="2024-08-09">2024-08-09</time>
                <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                    <path
                        d="M903.93 107.306H115.787c-51.213 0-93.204 42.505-93.204 93.72V825.29c0 51.724 41.99 93.717 93.717 93.717h788.144c51.72 0 93.717-41.993 93.717-93.717V201.025c-.512-51.214-43.017-93.719-94.23-93.719zm-788.144 64.527h788.657c16.385 0 29.704 13.316 29.704 29.704v390.229L760.54 402.285c-12.805-13.828-30.217-21.508-48.14-19.971-17.924 1.02-34.821 10.754-46.602 26.114l-172.582 239.16-87.06-85.52c-12.29-11.783-27.654-17.924-44.039-17.924-16.39.508-31.755 7.676-43.53 20.48L86.595 821.705V202.05c-1.025-17.416 12.804-30.73 29.191-30.217zm788.145 683.674H141.906l222.255-245.82 87.06 86.037c12.8 12.807 30.212 18.95 47.115 17.417 17.41-1.538 33.797-11.266 45.063-26.118l172.584-238.647 216.111 236.088 2.051-1.54V825.8c.509 16.39-13.315 29.706-30.214 29.706zm0 0"
                    />
                    <path
                        d="M318.072 509.827c79.89 0 144.417-65.037 144.417-144.416 0-79.378-64.527-144.925-144.417-144.925-79.891 0-144.416 64.527-144.416 144.412 0 79.892 64.525 144.93 144.416 144.93zm0-225.327c44.553 0 80.912 36.362 80.912 80.91 0 44.557-35.847 81.43-80.912 81.43-45.068 0-80.916-36.36-80.916-80.915 0-44.556 36.872-81.425 80.916-81.425zm0 0"
                    />
                </svg>
            </a>
        </li>

        <li class="u-item">
            <div class="u-line"></div>
            <div class="u-info">
                <a
                    href="https://www.fuuuy.cn/archives/983.html"
                    class="u-title"
                    title="『笔记』『学习』Typecho常量"
                    rel="noopener noreferrer"
                >
                    <span class="u-badge">置顶</span>
                    <span class="u-txt">『笔记』『学习』Typecho常量</span>
                </a>
                <a
                    class="u-abstract"
                    href="https://www.fuuuy.cn/archives/983.html"
                    title="文章摘要"
                    rel="noopener noreferrer"
                >Typecho常量，在 `config.inc.php`
                    最后面插入一行代码就可以启动一些功能或者重新定义一些参数，在
                    `config.inc.php` 中加是全局生效的，不在 `config.inc.php`
                    中其实也可以生效，只是在你加的位置那个局部生效。 ## debug模式
                    平时不建议开启，遇到报错或者开发东西时最好开启，可以看到更详细的报错
                    ```php define('__TYPECHO_DEBUG__', true); ``` ## 强制https
                    当你用https的时候typecho会自动识别的，但是因为大家的环境千差万别，会有识别错误的情况，比如你https都布置好了，但是程序依旧只会加载http的，所以该常量的作用就是强制程序使用https，解决识别错误的情况。
                    ```php define('__TYPECHO_SECUER__', true); ``` ## 公共头像地址替换
                    Typecho用的GRAVATR的公共头像地址，GRAVATR的服务器在美国，虽然它在全世界做镜像，但是在国内依旧很慢。然后发现有国内有很多人为其做反向代理，把头像缓存到本地，来提高速度，以前大家可能会使用插件来替换Typecho的GRAVATR的默认地址，实际上不需要，我们用这个常量就可以了，比如我们替换成
                    `https://gravatar.cat.net/avatar/` ，用法如下 用法
                    在config.inc.php最后面插入 `define('__TYPECHO_GRAVATR_PREFIX__',
                    'https://gravatar.cat.net/avatar'); ` 这样一来typecho就会替换成
                    `https://gravatar.cat.net/avatar/`
                    渠道的头像地址。【有些模板可能不支持】 ## 后台路径自定义
                    后台路径字定义，用于修改程序后台地址，提高安全性。
                    typecho默认后台地址是admin，如果我们想改成typecho-admin，那么首先登陆服务器把admin文件夹名字改成typecho-admin。
                    然后在config.inc.php找到define('__TYPECHO_ADMIN_DIR__',
                    '/admin/');将其中的admin改成typecho-admin即可。 ## 自定义上传附件目录
                    可以单独定义一个不在typecho下的附件上传地址 存储到这里有什么用呢？
                    在config.inc.php最后面插入 ```php define('__TYPECHO_UPLOAD_DIR__',
                    '/www/static'); define('__TYPECHO_UPLOAD_URL__',
                    'https://xxxxx.upyun.com'); ``` ## 开启动态域名
                    如果你站绑定了多个域名，可能非后台设置的域名访问会出现跨域加载问题，可以使用他开启动态域名，这样就可以使用多个域名绑定在同一个站点了
                    ```php define('__TYPECHO_DYNAMIC_SITE_URL__',true); ```</a
                >
                <div class="u-meta">
                    <ul class="u-items">
                        <li>2024年01月18日</li>
                        <li>3,818 阅读</li>
                        <li>3 评论</li>
                        <li>6 点赞</li>
                    </ul>
                    <div class="u-cate">
                        <svg
                            class="u-icon"
                            viewBox="0 0 1024 1024"
                            xmlns="http://www.w3.org/2000/svg"
                            width="15"
                            height="15"
                        >
                            <path
                                d="M512.2 564.743a76.818 76.818 0 0 1-30.973-6.508L108.224 393.877c-26.105-11.508-42.56-35.755-42.927-63.272-.384-27.44 15.356-52.053 41.042-64.232l373.004-176.74c20.591-9.737 45.16-9.755 65.75.017L917.68 266.39c25.668 12.188 41.39 36.792 41.024 64.231-.384 27.5-16.821 51.73-42.908 63.237l-372.57 164.377a77.18 77.18 0 0 1-31.025 6.508zM139.843 329.592l370.213 163.241c1.291.56 3.018.567 4.345-.009l369.758-163.128-369.706-175.464v-.01c-1.326-.628-3.158-.636-4.502 0l-370.108 175.37zm748.015 1.858h.175-.175zM512.376 941.674c-10.348 0-20.8-2.32-30.537-6.997L121.05 778.624c-18.113-7.834-26.454-28.87-18.62-46.983 7.835-18.112 28.862-26.488 46.993-18.61l362.08 156.629 345.26-156.366c17.939-8.166 39.14-.253 47.324 17.746 8.166 17.964.227 39.157-17.729 47.324l-344.51 156.61c-9.196 4.449-19.281 6.7-29.471 6.7z"
                                fill="currentColor"
                            />
                            <path
                                d="M871.563 515.449L511.81 671.775 152.358 515.787v73.578a34.248 34.248 0 0 0 20.76 31.48l301.518 129.19c11.806 5.703 24.499 8.546 37.175 8.546s25.367-2.843 37.174-8.546L850.82 620.534a34.248 34.248 0 0 0 20.744-31.474V515.45z"
                                fill="#ff6a18"
                            />
                        </svg>
                        <a
                            class="u-link"
                            rel="noopener noreferrer"
                            href="https://www.fuuuy.cn/category/typecho/"
                        >Typecho</a
                        >
                    </div>
                </div>
            </div>

            <a
                href="https://www.fuuuy.cn/archives/983.html"
                class="u-thumb"
                title="『笔记』『学习』Typecho常量"
                rel="noopener noreferrer"
            >
                <img
                    src="https://www.fuuuy.cn/usr/themes/Joe/assets/thumb/11.jpg"
                    alt="『笔记』『学习』Typecho常量"
                />
                <time datetime="2024-01-18">2024-01-18</time>
                <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                    <path
                        d="M903.93 107.306H115.787c-51.213 0-93.204 42.505-93.204 93.72V825.29c0 51.724 41.99 93.717 93.717 93.717h788.144c51.72 0 93.717-41.993 93.717-93.717V201.025c-.512-51.214-43.017-93.719-94.23-93.719zm-788.144 64.527h788.657c16.385 0 29.704 13.316 29.704 29.704v390.229L760.54 402.285c-12.805-13.828-30.217-21.508-48.14-19.971-17.924 1.02-34.821 10.754-46.602 26.114l-172.582 239.16-87.06-85.52c-12.29-11.783-27.654-17.924-44.039-17.924-16.39.508-31.755 7.676-43.53 20.48L86.595 821.705V202.05c-1.025-17.416 12.804-30.73 29.191-30.217zm788.145 683.674H141.906l222.255-245.82 87.06 86.037c12.8 12.807 30.212 18.95 47.115 17.417 17.41-1.538 33.797-11.266 45.063-26.118l172.584-238.647 216.111 236.088 2.051-1.54V825.8c.509 16.39-13.315 29.706-30.214 29.706zm0 0"
                    />
                    <path
                        d="M318.072 509.827c79.89 0 144.417-65.037 144.417-144.416 0-79.378-64.527-144.925-144.417-144.925-79.891 0-144.416 64.527-144.416 144.412 0 79.892 64.525 144.93 144.416 144.93zm0-225.327c44.553 0 80.912 36.362 80.912 80.91 0 44.557-35.847 81.43-80.912 81.43-45.068 0-80.916-36.36-80.916-80.915 0-44.556 36.872-81.425 80.916-81.425zm0 0"
                    />
                </svg>
            </a>
        </li>

        <li class="u-item">
            <div class="u-line"></div>
            <div class="u-info">
                <a
                    href="https://www.fuuuy.cn/archives/938.html"
                    class="u-title"
                    title="『笔记』『教程』搭建FRP内网穿透，轻松实现外网访问群晖"
                    rel="noopener noreferrer"
                >
                    <span class="u-badge">置顶</span>
                    <span class="u-txt">『笔记』『教程』搭建FRP内网穿透，轻松实现外网访问群晖</span>
                </a>
                <a
                    class="u-abstract"
                    href="https://www.fuuuy.cn/archives/938.html"
                    title="文章摘要"
                    rel="noopener noreferrer"
                >&gt; ## 前言
                    内网穿透frp穿透教程来了，不多bb直接上教程，想了解frp具体原理和详情的请百度搜索名，这里最终演示的目的是通过frp登陆群晖。
                    本教程适用于一下人群： 1. 没有公网想进行外网访问nas的 2.
                    有公网在公网出问题增加一个外网访问保障的 {alert type="success"}
                    友情提示，如果对linux或者命令不怎么熟悉的，就完全按照我的教程做（本教程已经尽力最简化了），我这里怎么操作，你就怎么操作，先保证成功，然后在根据自身个性化设置。
                    {/alert} 来个效果图
                    ![mqw83ecy.png](https://pic.fuuuy.cn/i/2026/06/27/6a3fa730ae173.png)
                    &gt; ## 一、服务端操作 ### （一）前提条件 1. SSH工具：FinalShell
                    下载地址 2. 一台具有公网ip的云服务器 ### （二）设置服务器root密码和ssh
                    1、 首先登陆腾讯云，修改服务器root密码（知道的话可以不修改）
                    ![mq2e4n6v.png](https://pic.fuuuy.cn/i/2026/06/06/6a2420e60f395.png)
                    2、用ssh工具登陆云服务器。
                    ![mq2e4ydf.png](https://pic.fuuuy.cn/i/2026/06/06/6a2420f74a17c.png)
                    ### （三）安装frps
                    1、因为frps官方安装需要vi编辑器和linux等命令，这里为了简便，采用github上开源的一键脚本安装frps，脚本有两个源，国外VPS用Github的源，国内的VPS建议使用Aliyun的源，要不可能很慢。
                    ```php Aliyun（阿里云源） #下载脚本（依次复制输入） wget
                    https://code.aliyun.com/MvsCode/frps-onekey/raw/master/install-frps.sh
                    -O ./install-frps.sh #设置脚本权限 chmod 700 ./install-frps.sh
                    #运行脚本 ./install-frps.sh install ```
                    2、本教程使用的是腾讯云国内服务器，使用Aliyun的源，依次输入命令，如下图。
                    ![mq2e5iim.png](https://pic.fuuuy.cn/i/2026/06/06/6a24210f6a892.png)
                    3、输入第三条命令以后回车进入配置界面，选择下载frps的下载地址，这里面我们选择【1】。
                    ![mq2e6if2.png](https://pic.fuuuy.cn/i/2026/06/06/6a24213d34cf8.png)
                    下面的一些端口号及配置请根据自身选择输入，不要完全按照我的照搬，如果不明白端口的意思就按照我的输入，在教程完成之后，明白了端口的意义，在根据自身需求修改。（尤其标记重要的请一定要修改）
                    4、输入frps的通信端口，请根据自己需求输入，我这里输入【7000】
                    ![mq2e6pzv.png](https://pic.fuuuy.cn/i/2026/06/06/6a24214550d9f.png)
                    5、输入http通信端口，我这里输入【8880】（重要）
                    ![mq2e6w0h.png](https://pic.fuuuy.cn/i/2026/06/06/6a24214cdf9f0.png)
                    6、输入https通信端口，我这里输入【8443】（重要）
                    ![mq2e72xe.png](https://pic.fuuuy.cn/i/2026/06/06/6a242155d52ac.png)
                    7、输入frp信息面板端口，我这里输入【8444】
                    ![mq2e7a95.png](https://pic.fuuuy.cn/i/2026/06/06/6a24215f5a475.png)
                    8、分别输入管理面板用户名和密码，例如用户名为admin，管理密码为admin。
                    ![mq2e7hzk.png](https://pic.fuuuy.cn/i/2026/06/06/6a24216a86d8c.png)
                    9、输入通信密码，我这里输入去、12345678（重要）
                    ![mq2e7o2f.png](https://pic.fuuuy.cn/i/2026/06/06/6a2421719834d.png)
                    10、设置域名，如果有就填写，没有就默认IP，这里我选择默认。
                    ![mq2e7y0i.png](https://pic.fuuuy.cn/i/2026/06/06/6a24217e314e1.png)
                    11、接下来的步骤一路默认敲击回车就行
                    12、出现这个界面核对之前输入的信息是否正确，然后继续下一步。
                    ![mq2e84iz.png](https://pic.fuuuy.cn/i/2026/06/06/6a242189a9753.png)
                    13、稍等片刻，会出现如下界面。
                    ![mq2ehjfc.png](https://pic.fuuuy.cn/i/2026/06/06/6a24233f5688c.png)
                    14、登陆腾讯云控制台找到【防火墙设置】开放4、5、6、7步骤的端口，这里我开放【7000】【8880】【8443【8444】】端口。（多个端口请用英文输入状态下的,隔开）
                    ![mq2e8p4u.png](https://pic.fuuuy.cn/i/2026/06/06/6a2421a24f270.png)
                    15、
                    浏览器输入域名（ip）:端口号，如果出现下面网页说明后台搭建成功，这里我输入
                    http://152.136.119.20:8444 用户名和密码为步骤8设置。
                    ![mq2eaf27.png](https://pic.fuuuy.cn/i/2026/06/06/6a2421f1c79a3.png)
                    服务器端成功部署完成，总体来说使用一键脚本部署还是非常简单的，感谢一键脚本的开发作者。
                    &gt; ## 群辉客户端 1、登录群辉，打开file
                    station在docker目录下新建frp文件夹，在桌面新建立一个文本文档，然后将文本文档拖动到frp目录中。
                    ![mq2ebo06.png](https://pic.fuuuy.cn/i/2026/06/06/6a24222e80e03.png)
                    2、
                    双击文本文档，粘贴下如下命令，请根据自己情况灵活改变配置，这里举两个例子，一个是使用http协议访问NAS，一个是使用tcp协议登录ssh，然后ctrl+s保存，将文件重命名为frpc.ini。
                    ```php [common] # 服务器ip server_addr = 152.136.119.20 token =
                    12345678 # 端口 server_port = 7000 #名字,自定义 [nas] # 类型 type =
                    tcp # 局域网内设备ip local_ip = 192.168.31.11 # 局域网内设备端口
                    local_port = 5000 # 监听端口*可以修改为任意字母，等号后面的数字
                    remote_port = 5002 #名字,自定义 [ssh] # 类型 ssh类型为tcp type = tcp #
                    局域网内设备ip local_ip = 192.168.31.11 # 局域网内设备端口 local_port
                    = 22 # 监听端口*可以修改为任意字母，等号后面的数字 ```
                    `注意：所有监听端口都需要在服务器防火墙中开放。`
                    ![mq2egifk.png](https://pic.fuuuy.cn/i/2026/06/06/6a24230e137ce.png)
                    3、
                    打开群辉docker→注册表搜索'stilleshan'选择stilleshan-frpc下载镜像,下载好以后再镜像中启动。
                    ![mq2ebdmv.png](https://pic.fuuuy.cn/i/2026/06/06/6a24221f6a1f5.png)
                    4、
                    下载完成以后启动映像，容器名称默认，勾选使用高级权限执行容器，然后点击高级设置。
                    ![mq2efawj.png](https://pic.fuuuy.cn/i/2026/06/06/6a2422d5762ba.png)
                    5、 按照下面设置。 高级设置：勾选启用自动重新启动
                    存储空间：建立如下链接
                    ![mq2eaw3v.png](https://pic.fuuuy.cn/i/2026/06/06/6a242207ad202.png) -
                    映射路径为：/frp/frpc.ini - 网络：勾选与docker host相同的网络 -
                    端口设置、链接、环境保持默认设置不用修改
                    6、按照第5步配置完成以后，容器成功启动，如下图。
                    ![mq2eepku.png](https://pic.fuuuy.cn/i/2026/06/06/6a2422b9c3912.png)
                    7、这时候我们在浏览器中输入（域名）服务器ip:端口号即可以成功在外网访问。
                    域名方式：http://152.136.119.20:5002
                    ![mq2eebob.png](https://pic.fuuuy.cn/i/2026/06/06/6a2422abe3dcf.png)</a
                >
                <div class="u-meta">
                    <ul class="u-items">
                        <li>2023年02月21日</li>
                        <li>12,766 阅读</li>
                        <li>1 评论</li>
                        <li>669 点赞</li>
                    </ul>
                    <div class="u-cate">
                        <svg
                            class="u-icon"
                            viewBox="0 0 1024 1024"
                            xmlns="http://www.w3.org/2000/svg"
                            width="15"
                            height="15"
                        >
                            <path
                                d="M512.2 564.743a76.818 76.818 0 0 1-30.973-6.508L108.224 393.877c-26.105-11.508-42.56-35.755-42.927-63.272-.384-27.44 15.356-52.053 41.042-64.232l373.004-176.74c20.591-9.737 45.16-9.755 65.75.017L917.68 266.39c25.668 12.188 41.39 36.792 41.024 64.231-.384 27.5-16.821 51.73-42.908 63.237l-372.57 164.377a77.18 77.18 0 0 1-31.025 6.508zM139.843 329.592l370.213 163.241c1.291.56 3.018.567 4.345-.009l369.758-163.128-369.706-175.464v-.01c-1.326-.628-3.158-.636-4.502 0l-370.108 175.37zm748.015 1.858h.175-.175zM512.376 941.674c-10.348 0-20.8-2.32-30.537-6.997L121.05 778.624c-18.113-7.834-26.454-28.87-18.62-46.983 7.835-18.112 28.862-26.488 46.993-18.61l362.08 156.629 345.26-156.366c17.939-8.166 39.14-.253 47.324 17.746 8.166 17.964.227 39.157-17.729 47.324l-344.51 156.61c-9.196 4.449-19.281 6.7-29.471 6.7z"
                                fill="currentColor"
                            />
                            <path
                                d="M871.563 515.449L511.81 671.775 152.358 515.787v73.578a34.248 34.248 0 0 0 20.76 31.48l301.518 129.19c11.806 5.703 24.499 8.546 37.175 8.546s25.367-2.843 37.174-8.546L850.82 620.534a34.248 34.248 0 0 0 20.744-31.474V515.45z"
                                fill="#ff6a18"
                            />
                        </svg>
                        <a
                            class="u-link"
                            rel="noopener noreferrer"
                            href="https://www.fuuuy.cn/category/course/"
                        >技术教程</a
                        >
                    </div>
                </div>
            </div>

            <a
                href="https://www.fuuuy.cn/archives/938.html"
                class="u-thumb"
                title="『笔记』『教程』搭建FRP内网穿透，轻松实现外网访问群晖"
                rel="noopener noreferrer"
            >
                <img
                    src="https://pic.fuuuy.cn/i/2026/06/27/6a3fa730ae173.png"
                    alt="『笔记』『教程』搭建FRP内网穿透，轻松实现外网访问群晖"
                />
                <time datetime="2023-02-21">2023-02-21</time>
                <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                    <path
                        d="M903.93 107.306H115.787c-51.213 0-93.204 42.505-93.204 93.72V825.29c0 51.724 41.99 93.717 93.717 93.717h788.144c51.72 0 93.717-41.993 93.717-93.717V201.025c-.512-51.214-43.017-93.719-94.23-93.719zm-788.144 64.527h788.657c16.385 0 29.704 13.316 29.704 29.704v390.229L760.54 402.285c-12.805-13.828-30.217-21.508-48.14-19.971-17.924 1.02-34.821 10.754-46.602 26.114l-172.582 239.16-87.06-85.52c-12.29-11.783-27.654-17.924-44.039-17.924-16.39.508-31.755 7.676-43.53 20.48L86.595 821.705V202.05c-1.025-17.416 12.804-30.73 29.191-30.217zm788.145 683.674H141.906l222.255-245.82 87.06 86.037c12.8 12.807 30.212 18.95 47.115 17.417 17.41-1.538 33.797-11.266 45.063-26.118l172.584-238.647 216.111 236.088 2.051-1.54V825.8c.509 16.39-13.315 29.706-30.214 29.706zm0 0"
                    />
                    <path
                        d="M318.072 509.827c79.89 0 144.417-65.037 144.417-144.416 0-79.378-64.527-144.925-144.417-144.925-79.891 0-144.416 64.527-144.416 144.412 0 79.892 64.525 144.93 144.416 144.93zm0-225.327c44.553 0 80.912 36.362 80.912 80.91 0 44.557-35.847 81.43-80.912 81.43-45.068 0-80.916-36.36-80.916-80.915 0-44.556 36.872-81.425 80.916-81.425zm0 0"
                    />
                </svg>
            </a>
        </li>
    </ul>
</template>

<script>
export default {
    name: 'Posts',
}
</script>

<style lang="scss" scoped>
.m-posts {
    .u-item {
        position: relative;
        display: flex;
        // 两侧 15px 外边距，宽度相应收缩
        width: calc(100% - 30px);
        padding: 15px 0;
        margin: 0 15px;
        border-bottom: 1px solid var(--skin-line);

        &:last-child {
            border-bottom: none;
        }

        &:hover {
            .u-line {
                transform: scaleY(1);
            }

            .u-thumb {
                img {
                    opacity: 0.8;
                }

                time {
                    transform: translate3d(0, 0, 0);
                }
            }
        }

        // 左侧强调线：hover 时展开
        .u-line {
            position: absolute;
            z-index: 1;
            top: 15px;
            left: -15px;
            width: 4px;
            height: 25px;
            border-radius: 2px;
            background: var(--skin-accent);
            transform: scaleY(0);
            transition: transform 0.35s;
        }

        // 文字区
        .u-info {
            display: flex;
            flex-direction: column;
            flex: 1;
            min-width: 0;
        }

        .u-title {
            margin-bottom: 10px;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            /*! autoprefixer: off */
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            word-break: break-word;
            color: var(--skin-ink);
            font-size: 18px;
            line-height: 24px;
            max-height: 48px;
            transition: color 0.35s;

            // 文字从左向右划入的下划线
            .u-txt {
                background: linear-gradient(to right, var(--skin-accent), var(--skin-accent))
                    no-repeat right bottom;
                background-size: 0 2px;
                background-position-y: 108%;
                transition: background-size 800ms;
            }

            &:hover {
                color: var(--skin-accent);

                .u-txt {
                    background-position-x: left;
                    background-size: 100% 2px;
                }
            }
        }

        // 置顶徽标：待接入后端后按置顶数据显隐
        .u-badge {
            display: none;
            height: 20px;
            line-height: 20px;
            padding: 0 8px;
            margin-right: 5px;
            border-radius: 2px;
            background-image: linear-gradient(0deg, #3ca5f6 0%, #a86af9 100%);
            color: #fff;
            font-size: 12px;
            white-space: nowrap;
            vertical-align: 2px;
        }

        .u-abstract {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            /*! autoprefixer: off */
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            word-break: break-word;
            color: var(--skin-ink-2);
            line-height: 22px;
            max-height: 44px;
            opacity: 0.85;
            text-indent: 2em;
        }

        // 元信息：日期/阅读/评论/点赞 + 分类
        .u-meta {
            display: flex;
            align-items: center;
            margin-top: auto;
            color: var(--skin-ink-2);
            font-size: 13px;

            .u-items {
                display: flex;
                align-items: center;

                li::after {
                    content: '/';
                    color: var(--skin-line);
                    padding: 0 5px;
                }

                li:last-child::after {
                    display: none;
                }
            }

            .u-cate {
                display: flex;
                align-items: center;
                margin-left: auto;
                margin-right: 20px;

                .u-icon {
                    margin-right: 3px;
                    color: var(--skin-ink-2);
                }

                .u-link {
                    color: var(--skin-ink-2);
                }

                &:hover .u-link {
                    color: var(--skin-accent);
                }
            }
        }

        // 缩略图：右上日期胶囊 hover 滑入，左上图片占位图标
        .u-thumb {
            position: relative;
            flex-shrink: 0;
            width: 210px;
            height: 140px;
            margin-left: 15px;
            overflow: hidden;

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 4px;
                transition: opacity 0.35s;
            }

            time {
                position: absolute;
                z-index: 1;
                top: 5px;
                right: 5px;
                height: 20px;
                line-height: 20px;
                padding: 0 8px;
                border-radius: 10px;
                background: var(--skin-accent);
                color: #fff;
                font-size: 12px;
                transition: transform 0.35s;
                transform: translate3d(120%, 0, 0);
            }

            > svg {
                position: absolute;
                z-index: 1;
                top: 5px;
                left: 5px;
                width: 20px;
                height: 20px;
                fill: #fff;
            }
        }
    }
}
</style>
