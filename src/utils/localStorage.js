// 初始化律师数据
const initLawyers = () => {
  // 强制设置新的律师团队数据
  const defaultLawyers = [
    { id: 1, name: '陈律师', title: '高级合伙人', avatar: 'https://ui-avatars.com/api/?name=陈律师&background=10b981&color=fff&size=128' },
    { id: 2, name: '王律师', title: '诉讼主管', avatar: 'https://ui-avatars.com/api/?name=王律师&background=10b981&color=fff&size=128' },
    { id: 3, name: '曾律师', title: '知识产权专家', avatar: 'https://ui-avatars.com/api/?name=曾律师&background=10b981&color=fff&size=128' },
    { id: 4, name: '杨律师', title: '企业法律顾问', avatar: 'https://ui-avatars.com/api/?name=杨律师&background=10b981&color=fff&size=128' },
    { id: 5, name: '叶律师', title: '婚姻家庭律师', avatar: 'https://ui-avatars.com/api/?name=叶律师&background=10b981&color=fff&size=128' },
    { id: 6, name: '梁律师', title: '刑事辩护律师', avatar: 'https://ui-avatars.com/api/?name=梁律师&background=10b981&color=fff&size=128' },
    { id: 7, name: '赵律师', title: '房地产律师', avatar: 'https://ui-avatars.com/api/?name=赵律师&background=10b981&color=fff&size=128' },
    { id: 8, name: '朱律师', title: '金融律师', avatar: 'https://ui-avatars.com/api/?name=朱律师&background=10b981&color=fff&size=128' }
  ]
  localStorage.setItem('lawyers', JSON.stringify(defaultLawyers))
}

// 获取所有律师
const getLawyers = () => {
  const lawyers = localStorage.getItem('lawyers')
  return lawyers ? JSON.parse(lawyers) : []
}

// 添加律师
const addLawyer = (lawyer) => {
  const lawyers = getLawyers()
  const newLawyer = {
    id: Date.now(),
    ...lawyer,
    avatar: `https://ui-avatars.com/api/?name=${lawyer.name}&background=10b981&color=fff&size=128`
  }
  lawyers.push(newLawyer)
  localStorage.setItem('lawyers', JSON.stringify(lawyers))
  return newLawyer
}

// 删除律师
const deleteLawyer = (id) => {
  const lawyers = getLawyers()
  const updatedLawyers = lawyers.filter(lawyer => lawyer.id !== id)
  localStorage.setItem('lawyers', JSON.stringify(updatedLawyers))
  return updatedLawyers
}

// 初始化数据
initLawyers()

export { getLawyers, addLawyer, deleteLawyer }