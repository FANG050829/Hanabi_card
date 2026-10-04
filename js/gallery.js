/* ============================================================
 * 花火贺卡 · gallery.js
 * 灵感集市的数据：一条条精选贺卡的链接代码（card.html# 后面的那串）。
 * 零后端：本文件是唯一的“数据库”，收录新作品 = 提一个 PR 往列表里加一条。
 * 收录办法：在花火贺卡编辑器里做好一张卡，生成链接，
 * 把链接里 # 之后的整段（c1. 开头）粘到 code 里即可；
 * 请勿收录带音乐/照片/密语等私人内容的卡。
 * ============================================================ */
(function () {
  'use strict';
  window.HANABI_GALLERY = [
    {
      name: "生辰烟火",
      desc: "素笺 · 烟花",
      code: "c1.eyJmb250Ijoia2FpIn0"
    },
    {
      name: "月河星子",
      desc: "雾青 · 星空",
      code: "c1.eyJ0aXRsZSI6IuaciOWchuS6uuWuiSIsIm1lc3NhZ2UiOiLmnIjkuq7mhaLmhaLlj5jlnIbvvIzkuovmg4XmhaLmhaLlj5jlpb3jgIJcbuS7iuaZmueahOaciOiJsuecn-e-ju-8jFxu6K6w5b6X5oqs5aS055yL55yL44CCIiwib2NjYXNpb24iOiJtaWRhdXR1bW4iLCJ0aGVtZSI6Im1pZG5pZ2h0IiwiZWZmZWN0Ijoic3RhcmZpZWxkIn0"
    },
    {
      name: "平安落雪",
      desc: "雾青 · 飘雪",
      code: "c1.eyJ0aXRsZSI6IuW5s-WuieWWnOS5kCIsIm1lc3NhZ2UiOiLpk4PlhL_lk43vvIzpm6rokL3kuIvmnaXnmoTlo7Dpn7PlvojovbvjgIJcbuaEv-S9oOW5s-WuieWWnOS5kO-8jFxu5omA5b-155qE5Lq66YO95Zyo6Lqr6L6544CCIiwib2NjYXNpb24iOiJjaHJpc3RtYXMiLCJ0aGVtZSI6Im1pZG5pZ2h0IiwiZWZmZWN0Ijoic25vdyJ9"
    },
    {
      name: "星落是你",
      desc: "暮沙 · 流星雨 · 滑动解锁",
      code: "c1.eyJ0aXRsZSI6IuW_g-S4iuaYr-S9oCIsIm1lc3NhZ2UiOiLmg7PkuoblvojkuYXvvIzov5jmmK_lhrPlrprlkYror4nkvaDvvJpcbumBh-ingeS9oO-8jFxu5piv5oiR5omA5pyJ5aW96L-Q55qE5byA5aeL44CCIiwib2NjYXNpb24iOiJsb3ZlIiwidGhlbWUiOiJzdW5zZXQiLCJlZmZlY3QiOiJtZXRlb3IiLCJmb250Ijoia2FpIiwiZ2F0ZSI6InNsaWRlciJ9"
    },
    {
      name: "灯河祈愿",
      desc: "暮沙 · 天灯 · 许愿开场",
      code: "c1.eyJ0aXRsZSI6IuaJgOaEv-eahuaIkCIsIm1lc3NhZ2UiOiLmlL7kuIDnm4_lpKnnga_liLDmsrPkuIrljrvvvIxcbuabv-aIkeivtOe7meWknOepuuWQrO-8mlxu5L2g5omA55u85pyb55qE77yM6YO95Zyo6Lev5LiK44CCIiwib2NjYXNpb24iOiJ1bml2ZXJzYWwiLCJ0aGVtZSI6InN1bnNldCIsImVmZmVjdCI6ImxhbnRlcm4iLCJmb250Ijoia2FpIiwib3BlbmluZyI6Indpc2gifQ"
    },
    {
      name: "新岁彩带",
      desc: "暮沙 · 彩带",
      code: "c1.eyJ0aXRsZSI6IuaWsOaYpeW_q-S5kCIsIm1lc3NhZ2UiOiLniIbnq7nlo7Dph4zovp7ml6flsoHvvIxcbuaEv-S9oOaWsOeahOS4gOW5tO-8mlxu5pel5pel5piv5aW95pel77yM5LqL5LqL6aG65b-D5oSP44CCIiwib2NjYXNpb24iOiJuZXd5ZWFyIiwidGhlbWUiOiJzdW5zZXQiLCJlZmZlY3QiOiJjb25mZXR0aSIsImZvbnQiOiJoZWkifQ"
    },
    {
      name: "樱雨前程",
      desc: "樱贝 · 樱花",
      code: "c1.eyJ0aXRsZSI6IuWJjeeoi-S8vOmUpiIsIm1lc3NhZ2UiOiLlpI_lpKnnu5PmnZ_kuobvvIzpnZLmmKXmsqHmnInjgIJcbuaEv-S9oOatpOWOu--8jOWJjeeoi-iiq-WFieeFp-S6ru-8jFxu5Zue5aS05pe277yM5oiR5Lus6YO95Zyo44CCIiwib2NjYXNpb24iOiJncmFkdWF0aW9uIiwidGhlbWUiOiJzYWt1cmEiLCJlZmZlY3QiOiJwZXRhbHMifQ"
    },
    {
      name: "横卷星河",
      desc: "夜空 · 星空 · 电脑横屏",
      code: "c1.eyJ0aXRsZSI6IuS7iuWknOaYn-aysyIsIm1lc3NhZ2UiOiLmiorov5nlj6XnpZ3npo_mlL7ov5vlpJznqbrvvJpcbuaEv-S9oOecvOmHjOacieaYn-i-sO-8jFxu5b-D6YeM5pyJ5pqW5oSP77yM6Lev5LiK5pyJ5riF6aOO44CCIiwib2NjYXNpb24iOiJ1bml2ZXJzYWwiLCJsYXlvdXQiOiJzY3JvbGwiLCJ0aGVtZSI6Im5pZ2h0IiwiZWZmZWN0Ijoic3RhcmZpZWxkIn0"
    },
    {
      name: "屏风夜帖",
      desc: "墨夜 · 萤火 · 电脑横屏",
      code: "c1.eyJ0aXRsZSI6IuiwouiwouS9oCIsIm1lc3NhZ2UiOiLosKLosKLkvaDmnaXov4fmiJHnmoTnlJ_mtLvvvIxcbuWDj-WGrOWkqemHjOeahOS4gOadr-eDreiMtuOAglxu6L-Z5Lu95b-D5oSP77yM6K6w5b6X5pS25aW944CCIiwib2NjYXNpb24iOiJ0aGFua3MiLCJsYXlvdXQiOiJmb2xkaW5nIiwidGhlbWUiOiJpbmsiLCJlZmZlY3QiOiJmaXJlZmxpZXMiLCJmb250Ijoia2FpIn0"
    },
    {
      name: "粽叶安康",
      desc: "雾青 · 蒲公英 · 端午",
      code: "c1.eyJ0aXRsZSI6Iuerr-WNiOWuieW6tyIsIm1lc3NhZ2UiOiLnsr3lj7bljIXkvY_lpb3ml6XlrZDvvIxcbuiJvuiNieaMguS4iumXqOalo-OAglxu5oS_5L2g5a6J5bq36aG66YGC77yM6K-46YKq6YCA5pWj44CCIiwib2NjYXNpb24iOiJkcmFnb25ib2F0IiwidGhlbWUiOiJtaWRuaWdodCIsImVmZmVjdCI6ImRhbmRlbGlvbiJ9"
    },
    {
      name: "金榜题名",
      desc: "特刊 · 星空 · 考试加油",
      code: "c1.eyJ0aXRsZSI6IuiAg-ivleWKoOayuSIsIm1lc3NhZ2UiOiLkvaDnhqzov4fnmoTlpJzjgIHliLfov4fnmoTpopjvvIxcbumDveS8muWcqOiAg-WcuuS4iuWPmOaIkOW6leawlOOAglxu56iz56iz5Zyw5YaZ77yM5oiR5Zyo5aSW6Z2i562J5L2g44CCIiwib2NjYXNpb24iOiJleGFtIiwidGhlbWUiOiJwYXBlciIsImVmZmVjdCI6InN0YXJmaWVsZCJ9"
    },
    {
      name: "慈晖满纸",
      desc: "樱贝 · 樱花 · 母亲节",
      code: "c1.eyJ0aXRsZSI6IuWmiOWmiOi-m-iLpuS6hiIsIm1lc3NhZ2UiOiLkvaDmiormnIDlpb3nmoTpg73nu5nkuobmiJHvvIxcbuWNtOaAu-ivtOiHquW3seS4jee8uuS7gOS5iOOAglxu6L-Z5LiA5qyh77yM5o2i5oiR5p2l55a85L2g44CCIiwib2NjYXNpb24iOiJtb3RoZXJzIiwidGhlbWUiOiJzYWt1cmEiLCJlZmZlY3QiOiJwZXRhbHMiLCJmb250Ijoia2FpIn0"
    },
  ];
})();
