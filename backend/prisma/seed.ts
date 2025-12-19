import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/utils/hash.util';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 开始插入种子数据...');

  // 系统预设分类 - 支出类型
  const expenseCategories = [
    { name: '餐饮', type: 'expense', icon: '🍔', isSystem: true },
    { name: '交通', type: 'expense', icon: '🚗', isSystem: true },
    { name: '购物', type: 'expense', icon: '🛍️', isSystem: true },
    { name: '娱乐', type: 'expense', icon: '🎮', isSystem: true },
    { name: '医疗', type: 'expense', icon: '🏥', isSystem: true },
    { name: '住房', type: 'expense', icon: '🏠', isSystem: true },
    { name: '教育', type: 'expense', icon: '📚', isSystem: true },
    { name: '其他', type: 'expense', icon: '📦', isSystem: true },
  ];

  // 系统预设分类 - 收入类型
  const incomeCategories = [
    { name: '工资', type: 'income', icon: '💰', isSystem: true },
    { name: '兼职', type: 'income', icon: '💼', isSystem: true },
    { name: '投资', type: 'income', icon: '📈', isSystem: true },
    { name: '礼金', type: 'income', icon: '🎁', isSystem: true },
    { name: '其他', type: 'income', icon: '💵', isSystem: true },
  ];

  // 插入支出分类
  console.log('📤 插入支出分类...');
  for (const category of expenseCategories) {
    await prisma.category.upsert({
      where: { id: 0 }, // 使用 id: 0 作为占位符，因为实际会根据 name+type 判断
      update: {},
      create: category,
    });
  }

  // 插入收入分类
  console.log('📥 插入收入分类...');
  for (const category of incomeCategories) {
    await prisma.category.upsert({
      where: { id: 0 },
      update: {},
      create: category,
    });
  }

  // 插入初始管理员账号
  console.log('👤 插入初始管理员账号...');
  const adminPassword = await hashPassword('admin123');

  await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: adminPassword,
      nickname: '系统管理员',
    },
  });

  console.log('✅ 种子数据插入完成！');
  console.log(`   - 支出分类：${expenseCategories.length} 个`);
  console.log(`   - 收入分类：${incomeCategories.length} 个`);
  console.log(`   - 管理员账号：admin / admin123`);
}

main()
  .catch((e) => {
    console.error('❌ 种子数据插入失败:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
