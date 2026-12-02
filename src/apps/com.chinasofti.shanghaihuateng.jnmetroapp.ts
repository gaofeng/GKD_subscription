import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.chinasofti.shanghaihuateng.jnmetroapp',
  name: '济南地铁',
  groups: [
    {
      key: 4,
      name: '其他弹窗-网络代理或VPN提醒',
      desc: '点击"我已明白此风险，依然继续"',
      fastQuery: true,
      rules: [
        {
          // 快照: E:\gkd\snapshot-1793958987815.zip
          // 界面 activity: com.a.b.c.DECMsgDialog (混淆名, 升级易变, 不用它锚定)
          // 弹窗内唯一按钮, 无资源 id, 只能按 text 定位, 文本足够唯一
          matches: '[text="我已明白此风险，依然继续"][visibleToUser=true]',
        },
      ],
    },
  ],
});
