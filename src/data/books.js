// 书籍数据 - 包含分类和时间线信息
export const books = [
  {
    id: 1,
    title: '被讨厌的勇气',
    author: '岸见一郎 / 古贺史健',
    category: '个人成长',
    tags: ['心理学', '阿德勒'],
    readDate: '2024-01-15',
    rating: 5,
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop',
    description: '阿德勒心理学的入门经典，教你如何获得真正的自由和幸福。'
  },
  {
    id: 2,
    title: '财富自由之路',
    author: '李笑来',
    category: '理财投资',
    tags: ['财富', '投资', '成长'],
    readDate: '2024-02-20',
    rating: 4,
    cover: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=300&h=400&fit=crop',
    description: '关于如何实现财富自由的思考与实践指南。'
  },
  {
    id: 3,
    title: '持续买入',
    author: '尼克·马吉奥利',
    category: '理财投资',
    tags: ['投资', '定投', '财富'],
    readDate: '2024-03-10',
    rating: 4,
    cover: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=300&h=400&fit=crop',
    description: '关于长期投资和持续买入的智慧。'
  },
  {
    id: 4,
    title: '当下的力量',
    author: '埃克哈特·托利',
    category: '个人成长',
    tags: ['灵性', '正念', '心理学'],
    readDate: '2024-04-05',
    rating: 5,
    cover: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=300&h=400&fit=crop',
    description: '关于活在当下、寻找内心平静的经典之作。'
  },
  {
    id: 5,
    title: '纳瓦尔宝典',
    author: '埃里克·乔根森',
    category: '个人成长',
    tags: ['智慧', '财富', '幸福'],
    readDate: '2024-05-12',
    rating: 5,
    cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300&h=400&fit=crop',
    description: '硅谷传奇人物纳瓦尔的智慧合集，关于财富与幸福的思考。'
  },
  {
    id: 6,
    title: '内容即品牌',
    author: '刘飞',
    category: '商业',
    tags: ['品牌', '营销', '内容'],
    readDate: '2024-06-08',
    rating: 4,
    cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=400&fit=crop',
    description: '关于如何通过内容打造品牌的实战指南。'
  },
  {
    id: 7,
    title: '认知觉醒',
    author: '周岭',
    category: '个人成长',
    tags: ['认知', '成长', '思维'],
    readDate: '2024-07-20',
    rating: 5,
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop',
    description: '开启自我改变的原动力，重塑认知体系。'
  },
  {
    id: 8,
    title: '思考，快与慢',
    author: '丹尼尔·卡尼曼',
    category: '心理学',
    tags: ['思维', '决策', '行为经济学'],
    readDate: '2024-08-15',
    rating: 5,
    cover: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&h=400&fit=crop',
    description: '诺贝尔奖得主关于人类思维模式的经典著作。'
  },
  {
    id: 9,
    title: '瓦尔登湖',
    author: '亨利·大卫·梭罗',
    category: '文学',
    tags: ['经典', '哲学', '自然'],
    readDate: '2024-09-01',
    rating: 5,
    cover: 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=300&h=400&fit=crop',
    description: '关于简朴生活、自然与心灵宁静的经典散文。'
  },
  {
    id: 10,
    title: '微习惯',
    author: '斯蒂芬·盖斯',
    category: '个人成长',
    tags: ['习惯', '成长', '自我管理'],
    readDate: '2024-09-25',
    rating: 4,
    cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop',
    description: '通过微小的习惯改变，实现人生的巨大转变。'
  },
  {
    id: 11,
    title: '围城',
    author: '钱钟书',
    category: '文学',
    tags: ['经典', '小说', '中国文学'],
    readDate: '2024-10-10',
    rating: 5,
    cover: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300&h=400&fit=crop',
    description: '中国现代文学经典，关于婚姻与人生的深刻思考。'
  },
  {
    id: 12,
    title: '我看见的世界',
    author: '李飞飞',
    category: '科技',
    tags: ['AI', '科技', '传记'],
    readDate: '2024-11-05',
    rating: 5,
    cover: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=400&fit=crop',
    description: 'AI 领域先驱李飞飞的自传，关于人工智能与人文精神。'
  },
  {
    id: 13,
    title: '无穷的开始',
    author: '大卫·多伊奇',
    category: '科学',
    tags: ['科学', '哲学', '知识'],
    readDate: '2024-12-01',
    rating: 5,
    cover: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=300&h=400&fit=crop',
    description: '关于知识、解释和宇宙本质的深刻思考。'
  },
  {
    id: 14,
    title: '小狗钱钱',
    author: '博多·舍费尔',
    category: '理财投资',
    tags: ['理财', '财商', '儿童'],
    readDate: '2025-01-15',
    rating: 4,
    cover: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=300&h=400&fit=crop',
    description: '财商启蒙经典，用童话故事讲述理财智慧。'
  },
  {
    id: 15,
    title: '斜阳',
    author: '太宰治',
    category: '文学',
    tags: ['日本文学', '经典', '小说'],
    readDate: '2025-02-20',
    rating: 4,
    cover: 'https://images.unsplash.com/photo-1518373714866-3f1478910cc0?w=300&h=400&fit=crop',
    description: '日本战后文学代表作，关于颓废与救赎。'
  }
]

// 书籍分类
export const categories = [
  { id: 'all', name: '全部', icon: '📚' },
  { id: '个人成长', name: '个人成长', icon: '🌱' },
  { id: '理财投资', name: '理财投资', icon: '💰' },
  { id: '心理学', name: '心理学', icon: '🧠' },
  { id: '文学', name: '文学', icon: '📖' },
  { id: '科学', name: '科学', icon: '🔬' },
  { id: '科技', name: '科技', icon: '💻' },
  { id: '商业', name: '商业', icon: '💼' }
]
