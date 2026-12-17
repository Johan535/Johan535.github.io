// Each entry is [year, Chinese title, English title, Chinese details, English details].
const achievements=[
  [
    "2026",
    "校级奖学金",
    "University scholarship",
    "浙江理工大学科技与艺术学院",
    "Keyi College of Zhejiang Sci-Tech University"
  ],
  [
    "2026.01",
    "多源寻人信息关联分析平台 V1.0",
    "Multi-source Missing Person Information Analysis Platform V1.0",
    "计算机软件著作权 · 著作人 · 原始取得",
    "Software copyright · Author · Original acquisition"
  ],
  [
    "2026.01",
    "寻人资源动态调配平台 V1.0",
    "Dynamic Resource Allocation Platform for Missing Person Searches V1.0",
    "计算机软件著作权 · 著作人 · 原始取得",
    "Software copyright · Author · Original acquisition"
  ],
  [
    "2025.10",
    "《马拉松赛事高质量发展的多维度优化策略研究》",
    "Multidimensional Strategies for Improving the Quality of Marathon Events",
    "论文 · 第一作者 · 2025 年 10 月刊发",
    "Published October 2025 · First author"
  ],
  [
    "2025.10",
    "2026“开发者”挑战赛",
    "2026 Developer Challenge",
    "决赛一等奖 · 获奖时间为 2025 年 10 月",
    "First prize in the finals · Awarded October 2025"
  ],
  [
    "2024.10",
    "浙江省网络与信息安全挑战赛",
    "Zhejiang Network and Information Security Challenge",
    "省级三等奖",
    "Third prize at provincial level"
  ],
  [
    "2024.10",
    "「暖途智寻」人口走失智能找寻系统",
    "Nuantu Zhixun · A smart search system for missing people",
    "省级大学生创新创业训练计划项目 · 第一负责人",
    "Provincial undergraduate innovation and entrepreneurship project · Project lead"
  ]
];
for(const [year,cn,eng,desc,info] of achievements){
 const article=document.createElement('article');article.className='line';const tm=document.createElement('time');tm.textContent=year;
 const box=document.createElement('div'),h=document.createElement('h3'),p=document.createElement('p');h.textContent=t(cn,eng);p.textContent=t(desc,info);box.append(h,p);
 if(cn.includes('暖途智寻')){const a=document.createElement('a');a.href='https://johan535.github.io/nuantu-zhixun/';a.textContent=t('打开项目演示 ↗','Try the prototype ↗');box.append(a)}
 article.append(tm,box);$('extra').append(article);
}
