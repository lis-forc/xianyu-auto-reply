/** 公开首页：仅保留品牌信息与登录入口，不加载广告与联系方式。 */
import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Zap, Package } from 'lucide-react'
import { AuthNavbar, PublicPageFooter } from '@/components/common/AuthNavbar'

const HIGHLIGHTS = [
  { icon: Zap, title: '自动回复', desc: '关键词或 AI 接管买家咨询，7×24 小时在线' },
  { icon: Package, title: '自动发货', desc: '付款即发卡密，规格精确匹配，防重发' },
  { icon: ShieldCheck, title: '安全可控', desc: '账号独立隔离，操作留痕，随时可停' },
] as const

export function Home() {
  return (
    <div className="min-h-screen bg-slate-50 transition-colors duration-200 dark:bg-slate-900">
      <AuthNavbar />
      <main className="mx-auto flex max-w-3xl flex-col items-center px-4 pb-16 pt-28 text-center sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          闲鱼自动回复管理系统
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
          多账号管理 · 智能回复 · 虚拟商品自动发货，把重复的客服工作交给系统。
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            进入系统
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/register"
            className="inline-flex items-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            注册账号
          </Link>
        </div>

        <div className="mt-14 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="vben-card">
                <div className="vben-card-body text-left">
                  <Icon className="h-5 w-5 text-blue-500" />
                  <p className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-100">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        <PublicPageFooter />
      </main>
    </div>
  )
}