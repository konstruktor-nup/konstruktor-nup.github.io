// Новогоднее оформление сайта: с 15 декабря 2026 года по 14 января 2027 года включительно, потом отключается само
(function () {
  const now = new Date();
  if (now < new Date(2026, 11, 15) || now >= new Date(2027, 0, 15)) return;
  const kk = document.documentElement.lang === "kk";
  const style = document.createElement("style");
  style.textContent = ".ny header{position:relative;overflow:hidden;background:linear-gradient(180deg,#0d1b38,#1C345E 60%,#24487d)}\n.ny header>*{position:relative;z-index:1}\n.ny .ny-garland{height:22px;margin-top:-6px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22230%22%20height%3D%2222%22%20viewBox%3D%220%200%20230%2022%22%3E%3Cpath%20d%3D%22M0%204%20Q28%2018%2057%205%20T115%205%20T172%205%20T230%204%22%20fill%3D%22none%22%20stroke%3D%22%236f86ad%22%20stroke-width%3D%221%22/%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%2213%22%20r%3D%226%22%20fill%3D%22%23e3bd55%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%2214%22%20cy%3D%2213%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%23e3bd55%22/%3E%3Ccircle%20cx%3D%2243%22%20cy%3D%2214%22%20r%3D%226%22%20fill%3D%22%23d98080%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%2243%22%20cy%3D%2214%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%23d98080%22/%3E%3Ccircle%20cx%3D%2272%22%20cy%3D%2213%22%20r%3D%226%22%20fill%3D%22%237fbf9a%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%2272%22%20cy%3D%2213%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%237fbf9a%22/%3E%3Ccircle%20cx%3D%22101%22%20cy%3D%2214%22%20r%3D%226%22%20fill%3D%22%238fb4e8%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%22101%22%20cy%3D%2214%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%238fb4e8%22/%3E%3Ccircle%20cx%3D%22130%22%20cy%3D%2213%22%20r%3D%226%22%20fill%3D%22%23e3bd55%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%22130%22%20cy%3D%2213%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%23e3bd55%22/%3E%3Ccircle%20cx%3D%22159%22%20cy%3D%2214%22%20r%3D%226%22%20fill%3D%22%23d98080%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%22159%22%20cy%3D%2214%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%23d98080%22/%3E%3Ccircle%20cx%3D%22188%22%20cy%3D%2213%22%20r%3D%226%22%20fill%3D%22%237fbf9a%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%22188%22%20cy%3D%2213%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%237fbf9a%22/%3E%3Ccircle%20cx%3D%22217%22%20cy%3D%2214%22%20r%3D%226%22%20fill%3D%22%238fb4e8%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%22217%22%20cy%3D%2214%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%238fb4e8%22/%3E%3C/svg%3E\") repeat-x}\n.ny header>.ny-snow{position:absolute;inset:0;z-index:0;pointer-events:none;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22230%22%20height%3D%22420%22%20viewBox%3D%220%200%20230%20420%22%3E%3Ccircle%20cx%3D%2264%22%20cy%3D%22159%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%22105%22%20cy%3D%22249%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2221%22%20cy%3D%2214%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2278%22%20cy%3D%22413%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%22137%22%20cy%3D%22278%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22203%22%20cy%3D%2292%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%2258%22%20cy%3D%2217%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22208%22%20cy%3D%22143%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2283%22%20cy%3D%22152%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%22222%22%20cy%3D%22194%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2290%22%20cy%3D%22347%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2267%22%20cy%3D%2295%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2249%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%225%22%20cy%3D%22153%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2283%22%20cy%3D%22395%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%22109%22%20cy%3D%22220%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22114%22%20cy%3D%22235%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2282%22%20cy%3D%22136%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%22240%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22136%22%20cy%3D%22277%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22183%22%20cy%3D%22179%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2254%22%20cy%3D%2238%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%22166%22%20cy%3D%22327%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%2251%22%20cy%3D%22186%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%22154%22%20cy%3D%22168%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2254%22%20cy%3D%22169%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%22185%22%20cy%3D%22121%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%22161%22%20cy%3D%22125%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%2249%22%20cy%3D%22152%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%22186%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2277%22%20cy%3D%22380%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%228%22%20cy%3D%22169%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%2243%22%20cy%3D%22400%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22224%22%20cy%3D%22321%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3C/svg%3E\") top left/230px 420px repeat;animation:ny-fall 24s linear infinite}\n@keyframes ny-fall{to{background-position:0 420px}}\n.ny .top img{box-sizing:content-box}\n.ny .ny-hello{color:#efd27e;font-weight:700;font-size:19px;margin:0 0 10px}\n.ny .hero{padding-bottom:104px}\n.ny .ny-ground{position:absolute;left:0;right:0;bottom:0;height:62px;z-index:0;pointer-events:none}\n.ny .ny-ground i{position:absolute;display:block}\n.ny .ny-trees{bottom:4px;right:24px;width:120px;height:62px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22120%22%20height%3D%2262%22%20viewBox%3D%220%200%20120%2062%22%3E%3Cpath%20d%3D%22M24%2012.0L32.6%2031.3H15.4Z%22%20fill%3D%22%232f5d62%22/%3E%3Cpath%20d%3D%22M24%2023.5L35.4%2042.8H12.6Z%22%20fill%3D%22%232f5d62%22/%3E%3Cpath%20d%3D%22M24%2035.0L38.3%2054.3H9.7Z%22%20fill%3D%22%232f5d62%22/%3E%3Crect%20x%3D%2222.5%22%20y%3D%2253.4%22%20width%3D%223%22%20height%3D%226.6000000000000005%22%20fill%3D%22%232f5d62%22/%3E%3Cpath%20d%3D%22M52%2028.0L57.6%2040.6H46.4Z%22%20fill%3D%22%233c6f70%22/%3E%3Cpath%20d%3D%22M52%2035.5L59.4%2048.1H44.6Z%22%20fill%3D%22%233c6f70%22/%3E%3Cpath%20d%3D%22M52%2043.0L61.3%2055.6H42.7Z%22%20fill%3D%22%233c6f70%22/%3E%3Crect%20x%3D%2250.5%22%20y%3D%2255.0%22%20width%3D%223%22%20height%3D%225.0%22%20fill%3D%22%233c6f70%22/%3E%3Cpath%20d%3D%22M98%2020.0L105.1%2036.0H90.9Z%22%20fill%3D%22%232f5d62%22/%3E%3Cpath%20d%3D%22M98%2029.5L107.4%2045.5H88.6Z%22%20fill%3D%22%232f5d62%22/%3E%3Cpath%20d%3D%22M98%2039.0L109.8%2055.0H86.2Z%22%20fill%3D%22%232f5d62%22/%3E%3Crect%20x%3D%2296.5%22%20y%3D%2254.2%22%20width%3D%223%22%20height%3D%225.800000000000001%22%20fill%3D%22%232f5d62%22/%3E%3C/svg%3E\") no-repeat}\n.ny .ny-wave{left:0;right:0;bottom:0;height:30px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22460%22%20height%3D%2230%22%20viewBox%3D%220%200%20460%2030%22%3E%3Cpath%20d%3D%22M0%2018%20Q80%206%20180%2017%20T340%2014%20T460%2018%20V30%20H0Z%22%20fill%3D%22%23dfe9f7%22%20opacity%3D%22.9%22/%3E%3C/svg%3E\") repeat-x bottom left}\n.ny .ny-sleigh{bottom:8px;left:0;width:200px;height:62px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22200%22%20height%3D%2262%22%20viewBox%3D%220%200%20200%2062%22%3E%3Cpath%20d%3D%22M62%2033%20Q90%2046%20118%2041%20Q145%2036%20164%2039%22%20stroke%3D%22%23e3bd55%22%20stroke-width%3D%22.9%22%20fill%3D%22none%22/%3E%3Cg%20transform%3D%22translate%28108%2023%29%22%3E%3Cpath%20d%3D%22M5%2020L1%2031M9%2021L11%2031M22%2021L20%2031M26%2019L32%2029%22%20stroke%3D%22%23a77f57%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22/%3E%3Cellipse%20cx%3D%2215%22%20cy%3D%2218%22%20rx%3D%2213%22%20ry%3D%226.5%22%20fill%3D%22%23c59a6d%22/%3E%3Ccircle%20cx%3D%223%22%20cy%3D%2215%22%20r%3D%222.2%22%20fill%3D%22%23f2e6d5%22/%3E%3Cpath%20d%3D%22M22%2016L28%206L33%209L28%2020Z%22%20fill%3D%22%23c59a6d%22/%3E%3Cellipse%20cx%3D%2233%22%20cy%3D%228%22%20rx%3D%226%22%20ry%3D%224%22%20transform%3D%22rotate%2820%2033%208%29%22%20fill%3D%22%23c59a6d%22/%3E%3Cpath%20d%3D%22M29%205L26%20-5M27%200L22%20-2M31%204L33%20-6M32%20-1L37%20-4%22%20stroke%3D%22%23e3bd55%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M28%205L23%204L27%208Z%22%20fill%3D%22%23a77f57%22/%3E%3Ccircle%20cx%3D%2233%22%20cy%3D%227%22%20r%3D%22.9%22%20fill%3D%22%231d2330%22/%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2210.5%22%20r%3D%221.7%22%20fill%3D%22%235a4332%22/%3E%3Cpath%20d%3D%22M24%2013L27%2020%22%20stroke%3D%22%23b3362c%22%20stroke-width%3D%222%22/%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%2221%22%20r%3D%221.6%22%20fill%3D%22%23e3bd55%22/%3E%3C/g%3E%3Cg%20transform%3D%22translate%28155%2021%29%22%3E%3Cpath%20d%3D%22M5%2020L1%2031M9%2021L11%2031M22%2021L20%2031M26%2019L32%2029%22%20stroke%3D%22%23a77f57%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22/%3E%3Cellipse%20cx%3D%2215%22%20cy%3D%2218%22%20rx%3D%2213%22%20ry%3D%226.5%22%20fill%3D%22%23c59a6d%22/%3E%3Ccircle%20cx%3D%223%22%20cy%3D%2215%22%20r%3D%222.2%22%20fill%3D%22%23f2e6d5%22/%3E%3Cpath%20d%3D%22M22%2016L28%206L33%209L28%2020Z%22%20fill%3D%22%23c59a6d%22/%3E%3Cellipse%20cx%3D%2233%22%20cy%3D%228%22%20rx%3D%226%22%20ry%3D%224%22%20transform%3D%22rotate%2820%2033%208%29%22%20fill%3D%22%23c59a6d%22/%3E%3Cpath%20d%3D%22M29%205L26%20-5M27%200L22%20-2M31%204L33%20-6M32%20-1L37%20-4%22%20stroke%3D%22%23e3bd55%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M28%205L23%204L27%208Z%22%20fill%3D%22%23a77f57%22/%3E%3Ccircle%20cx%3D%2233%22%20cy%3D%227%22%20r%3D%22.9%22%20fill%3D%22%231d2330%22/%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2210.5%22%20r%3D%221.7%22%20fill%3D%22%23e0604f%22/%3E%3Cpath%20d%3D%22M24%2013L27%2020%22%20stroke%3D%22%23b3362c%22%20stroke-width%3D%222%22/%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%2221%22%20r%3D%221.6%22%20fill%3D%22%23e3bd55%22/%3E%3C/g%3E%3Cpath%20d%3D%22M27%2040Q17%2030%2027%2022L25%2017L33%2018L31%2022Q45%2027%2040%2040Z%22%20fill%3D%22%238a6a48%22/%3E%3Crect%20x%3D%2234%22%20y%3D%2217%22%20width%3D%228%22%20height%3D%228%22%20fill%3D%22%235fa77f%22/%3E%3Cpath%20d%3D%22M38%2017V25M34%2021H42%22%20stroke%3D%22%23efd27e%22%20stroke-width%3D%221.2%22/%3E%3Cpath%20d%3D%22M44%2042L47%2027Q53%2021%2059%2027L64%2042Z%22%20fill%3D%22%23c0392f%22/%3E%3Cpath%20d%3D%22M58%2030L65%2033%22%20stroke%3D%22%23c0392f%22%20stroke-width%3D%224.5%22%20stroke-linecap%3D%22round%22/%3E%3Ccircle%20cx%3D%2266%22%20cy%3D%2233.5%22%20r%3D%222.4%22%20fill%3D%22%23f4f7fc%22/%3E%3Ccircle%20cx%3D%2253%22%20cy%3D%2219%22%20r%3D%225%22%20fill%3D%22%23f0c3a3%22/%3E%3Cpath%20d%3D%22M47.5%2020Q53%2024%2058.5%2020Q60%2030%2055%2036Q53%2033%2051%2035Q46%2029%2047.5%2020Z%22%20fill%3D%22%23f4f7fc%22/%3E%3Cpath%20d%3D%22M47%2017Q49%207%2057%208Q61%2010%2059%2017Z%22%20fill%3D%22%23c0392f%22/%3E%3Crect%20x%3D%2246%22%20y%3D%2215%22%20width%3D%2214%22%20height%3D%224%22%20rx%3D%222%22%20fill%3D%22%23f4f7fc%22/%3E%3Ccircle%20cx%3D%2255%22%20cy%3D%2218.6%22%20r%3D%22.8%22%20fill%3D%22%231d2330%22/%3E%3Cpath%20d%3D%22M22%2034Q24%2044%2034%2046H66Q75%2044%2074%2030Q70%2027%2068%2031Q69%2036%2064%2037H36Q30%2037%2029%2032Q25%2029%2022%2034Z%22%20fill%3D%22%23b3362c%22%20stroke%3D%22%23e3bd55%22%20stroke-width%3D%221.2%22/%3E%3Cpath%20d%3D%22M20%2051H70Q81%2051%2080%2043Q79%2039%2075%2041M34%2046V51M60%2046V51%22%20stroke%3D%22%23e3bd55%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22/%3E%3C/svg%3E\") no-repeat;animation:ny-ride 18s linear infinite;z-index:1}\n@keyframes ny-ride{0%{transform:translateX(-210px)}80%,100%{transform:translateX(100vw)}}\n.ny .ny-salute{cursor:pointer;border:0;font:inherit;font-weight:600;font-size:16px;background:linear-gradient(100deg,#b8901f,#e4c25a);color:#18233A}\n.ny-sky{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1000;visibility:hidden}\n@media (prefers-reduced-motion:reduce){.ny header>.ny-snow{animation:none}.ny .ny-sleigh{animation:none;transform:translateX(24px)}}\n";
  document.head.appendChild(style);
  document.documentElement.classList.add("ny");
  const el = (tag, cls, parent) => { const e = document.createElement(tag); e.className = cls; if (parent) parent.appendChild(e); return e; };
  const header = document.querySelector("header");
  el("div", "ny-snow", header).setAttribute("aria-hidden", "true");
  const top = header.querySelector(".top");
  top.after(el("div", "ny-garland"));
  const hero = header.querySelector(".hero");
  if (!hero) return;
  const hello = el("p", "ny-hello");
  hello.textContent = now.getFullYear() === 2026
    ? (kk ? "Келе жатқан 2027 жылмен!" : "С наступающим 2027 годом!")
    : (kk ? "Жаңа 2027 жылыңызбен!" : "С Новым 2027 годом!");
  hello.style.cssText = "font-size:19px;color:#efd27e;margin:0 0 10px";
  hero.prepend(hello);
  const ground = el("div", "ny-ground", header);
  ground.setAttribute("aria-hidden", "true");
  el("i", "ny-wave", ground);
  el("i", "ny-trees", ground);
  el("i", "ny-sleigh", ground);
const canvas = document.createElement("canvas");
let rockets = [];
let parts = [];
let veil = 0;
let raf = 0;
let last = 0;
let prevKind = -1;
const COLORS = ["#ff5d5d", "#ffd35a", "#6fe3a1", "#6fb8ff", "#d58cff", "#ff9a4d", "#ffffff", "#ff7ac0"];
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)];
function spark(x, y, angle, speed, color, o = {}) {
  parts.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, life: rnd(1.3, 1.9), color, size: 2.2, g: 90, drag: 1.5, trail: [], len: 10, twinkle: false, split: false, ...o });
}
const KINDS = [
  // пион: плотный шар
  (x, y, k) => {
    const c = pick();
    for (let i = 0; i < 150; i++) spark(x, y, rnd(0, 6.283), Math.sqrt(Math.random()) * 330 * k, c);
  },
  // два кольца
  (x, y, k) => {
    const [a, b] = [pick(), pick()];
    for (let i = 0; i < 70; i++) spark(x, y, i / 70 * 6.283, 320 * k, a);
    for (let i = 0; i < 40; i++) spark(x, y, i / 40 * 6.283, 170 * k, b, { size: 2.6 });
  },
  // золотая ива: долгие опадающие нити
  (x, y, k) => {
    for (let i = 0; i < 110; i++) spark(x, y, rnd(0, 6.283), rnd(60, 250) * k, "#ffc65c", { life: rnd(2.4, 3.3), g: 75, drag: 1.1, len: 24, size: 1.8 });
  },
  // пальма: несколько широких ветвей
  (x, y, k) => {
    const c = pick();
    for (let a = 0; a < 7; a++) {
      const base = a / 7 * 6.283 + 0.3;
      for (let i = 0; i < 16; i++) spark(x, y, base + rnd(-0.07, 0.07), rnd(90, 340) * k, c, { len: 12, size: 2.6, g: 120, life: rnd(1.6, 2.2) });
    }
  },
  // мерцающие звезды
  (x, y, k) => {
    for (let i = 0; i < 130; i++) spark(x, y, rnd(0, 6.283), rnd(40, 300) * k, Math.random() < 0.5 ? "#ffffff" : "#ffe28a", { twinkle: true, life: rnd(1.6, 2.6), g: 45, len: 3 });
  },
  // разноцветный с треском: искры вспыхивают второй раз
  (x, y, k) => {
    for (let i = 0; i < 46; i++) spark(x, y, rnd(0, 6.283), rnd(180, 320) * k, pick(), { split: true, life: rnd(0.8, 1.1), size: 2.8 });
  },
  // сердце
  (x, y, k) => {
    for (let i = 0; i < 90; i++) {
      const a = i / 90 * 6.283;
      const hx = 16 * Math.sin(a) ** 3;
      const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
      spark(x, y, Math.atan2(hy, hx), Math.hypot(hx, hy) * 19 * k, "#ff5d7a", { g: 35, life: rnd(1.6, 1.9), size: 2.6 });
    }
  }
];
function launch() {
  const w = canvas.clientWidth || window.innerWidth;
  const h = canvas.clientHeight || window.innerHeight;
  let kind = Math.floor(Math.random() * KINDS.length);
  if (kind === prevKind) kind = (kind + 1) % KINDS.length;
  prevKind = kind;
  const x = rnd(w * 0.25, w * 0.75);
  const top = rnd(h * 0.2, h * 0.42);
  rockets.push({ x, y: h + 10, vx: rnd(-40, 40), vy: -(h + 10 - top) / 0.8, top, kind, trail: [] });
  if (!raf) {
    canvas.style.visibility = "visible";
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
}
function line(ctx, trail, color, width, alpha) {
  for (let i = 1; i < trail.length; i++) {
    ctx.globalAlpha = alpha * (i / trail.length);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(trail[i - 1][0], trail[i - 1][1]);
    ctx.lineTo(trail[i][0], trail[i][1]);
    ctx.stroke();
  }
}
function frame(now) {
  const dt = Math.min(0.033, (now - last) / 1e3);
  last = now;
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const busy = rockets.length > 0 || parts.some((p) => p.age < p.life * 0.7);
  veil += ((busy ? 0.78 : 0) - veil) * Math.min(1, dt * 6);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = veil;
  ctx.fillStyle = "#08102a";
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  rockets = rockets.filter((r) => {
    r.x += r.vx * dt;
    r.y += r.vy * dt;
    r.trail.push([r.x, r.y]);
    if (r.trail.length > 12) r.trail.shift();
    line(ctx, r.trail, "#ffe2a0", 2.5, 1);
    if (r.y > r.top) return true;
    KINDS[r.kind](r.x, r.y, Math.min(1.3, h / 800));
    return false;
  });
  const born = [];
  parts = parts.filter((p) => {
    p.age += dt;
    if (p.age >= p.life) {
      if (p.split) born.push(p);
      return false;
    }
    const slow = Math.exp(-p.drag * dt);
    p.vx *= slow;
    p.vy = p.vy * slow + p.g * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.trail.push([p.x, p.y]);
    if (p.trail.length > p.len) p.trail.shift();
    let a = 1 - (p.age / p.life) ** 2;
    if (p.twinkle) a *= Math.random() < 0.35 ? 0.15 : 1;
    line(ctx, p.trail, p.color, p.size, a * 0.8);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * 0.8, 0, 6.283);
    ctx.fill();
    return true;
  });
  for (const p of born) for (let i = 0; i < 12; i++) spark(p.x, p.y, rnd(0, 6.283), rnd(40, 130), p.color, { life: rnd(0.4, 0.8), size: 1.6, len: 3, twinkle: true });
  ctx.globalAlpha = 1;
  if (rockets.length || parts.length || veil > 0.02) raf = requestAnimationFrame(frame);
  else {
    raf = 0;
    veil = 0;
    canvas.style.visibility = "hidden";
  }
}

  canvas.className = "ny-sky";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const button = el("button", "btn ny-salute", hero.querySelector(".btns"));
  button.type = "button";
  button.textContent = kk ? "✦ Отшашу" : "✦ Салют";
  button.addEventListener("click", launch);
})();
