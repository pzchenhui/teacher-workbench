/** AI mock generators — offline templates for each scene. */

const AI_GENERATORS: Record<string, (ctx: string) => string> = {
  objective(ctx) {
    return `1. 能准确说出${ctx || '本课'}的核心概念和关键特征\n2. 能通过对比分析归纳${ctx || '本课'}的主要表现手法\n3. 能运用所学方法独立完成一个${ctx || '本课'}相关的创作练习\n4. 能在讨论中表达自己的观点并引用文本证据支持`;
  },
  classAdaptation() {
    return '• 本班学生整体基础中等，部分学生注意力集中时间较短，建议将长环节拆分为5-8分钟的短任务\n• 前排3-5名学生对抽象概念理解较慢，建议增加直观示例和过渡性提问\n• 课堂讨论环节建议采用"先独立思考→再小组交流→最后全班分享"的三段式\n• 可提前准备2-3个梯度化的问题，根据课堂反应灵活调整难度';
  },
  materials() {
    return '• PPT课件：核心知识点可视化呈现，建议3-5页，每页不超过2个核心概念\n• 短视频/音频（2-3分钟）：用于导入环节，引发情感共鸣或认知冲突\n• 学案/任务单：供学生课堂练习使用，预留书写空间\n• 课后拓展阅读材料：供学有余力的学生深入探究';
  },
  flowStep(ctx) {
    return `教师引导学生回顾已有知识，提出引导性问题激发思考；学生独立思考1-2分钟后，与同桌交流观点；教师随机点名2-3名学生分享，板书关键词；全班对照课本验证并补充细节。`;
  },
  postEvidence() {
    return '• 课堂提问响应率：主动举手/回应的学生人数占比\n• 随堂练习完成率与正确率\n• 小组讨论中学生的发言深度（是否引用文本/使用专业术语）\n• 课后作业中方法迁移的使用情况';
  },
  adjustmentNotes() {
    return '• 精读环节时间偏紧，建议压缩导入至3分钟，为精读预留更多讨论时间\n• 小组讨论部分学生参与度低，下次可尝试指定发言角色（记录员、发言人、计时员）\n• 拓展迁移环节可提前布置课后预任务，让有准备的学生带动课堂';
  },
  classMeeting() {
    return '一、讨论议题\n1. 主题引入与背景说明\n2. 学生分组讨论（每组3-4人）\n3. 各组代表发言\n\n二、学生发言要点\n• 组1：观点摘要\n• 组2：观点摘要\n\n三、决议事项\n1. 达成共识的内容\n2. 待进一步讨论的问题';
  },
  parentSummary() {
    return '主要议题：\n1. 学生近期学习状态与成绩变化\n2. 家庭配合建议\n\n家长反馈：\n• 对学校教学安排表示理解与支持\n\n达成的共识：\n1. 家校双方定期沟通（每月至少一次）\n2. 学生在家学习时间建议不少于1.5小时/天';
  },
  noticeContent() {
    return '各位家长/同学：\n\n为落实教学安排，现将有关事项通知如下：\n\n一、事由\n（具体事项说明）\n\n二、时间\n（具体日期和时间段）\n\n三、地点\n（具体地点）\n\n四、要求\n1. 请准时参加，如有特殊情况请提前告知\n2. 注意安全\n\n如有疑问，请联系班主任。';
  },
  general(ctx) {
    return ctx ? `根据提供的信息，以下是建议内容：\n\n${ctx}\n\n请根据实际情况调整和完善。` : '请提供更多上下文信息，以便生成更精准的内容。';
  },
};

/**
 * Generate AI content for a given scene.
 * Simulates a delay (600-1400ms) so the UI shows a loading state.
 */
export async function aiGenerate(scene: string, context: string): Promise<string> {
  const gen = AI_GENERATORS[scene] || AI_GENERATORS.general;
  // Simulate async delay
  await new Promise<void>((resolve) => setTimeout(resolve, 600 + Math.random() * 800));
  return gen(context || '');
}
