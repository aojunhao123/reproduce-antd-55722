import '@rc-component/notification/assets/index.css'
import 'antd/dist/reset.css'
import { message } from 'antd'
import { useNotification } from '@rc-component/notification'
import './App.css'

function App() {
  const [api, holder] = useNotification({
    closable: true,
    showProgress: true,
  })

  const openBasic = () => {
    api.open({
      content: '来自 rc-notification 的基础提醒',
    })
  }

  const openPersistent = () => {
    api.open({
      key: 'persist',
      content: '不会自动关闭的提醒，可被覆盖更新',
      duration: null,
    })
  }

  const updatePersistent = () => {
    api.open({
      key: 'persist',
      content: '已更新的持久提醒（仍不会自动关闭）',
      duration: null,
    })
  }

  const openCustomDuration = () => {
    api.open({
      content: '2 秒后自动关闭的提醒',
      duration: 2,
    })
  }

  const destroyAll = () => {
    api.destroy()
  }

  return (
    <div className="page">
      <header>
        <h1>rc-notification Demo</h1>
        <p className="desc">
          简单示例，展示在全新 Vite + React 项目中如何调用 @rc-component/notification。
        </p>
      </header>

      <section className="block">
        <h2>rc-notification</h2>
        <div className="actions">
          <button onClick={openBasic}>基础提醒</button>
          <button onClick={openCustomDuration}>2 秒自动关闭</button>
          <button onClick={openPersistent}>持久提醒</button>
          <button onClick={updatePersistent}>更新持久提醒</button>
          <button className="danger" onClick={destroyAll}>
            清空全部
          </button>
        </div>
      </section>

      <section className="block">
        <h2>Ant Design Message</h2>
        <p className="desc">直接在同页调用 antd 的 message 全局提示。</p>
        <div className="actions">
          <button onClick={() => message.info('这是一条 info 提示')}>
            Info
          </button>
          <button onClick={() => message.success('操作成功')}>
            Success
          </button>
          <button onClick={() => message.warning('请检查输入')}>
            Warning
          </button>
          <button onClick={() => message.error('操作失败')}>
            Error
          </button>
          <button
            onClick={() => {
              const hide = message.loading('加载中...', 0)
              setTimeout(() => hide(), 1200)
            }}
          >
            Loading 关闭
          </button>
        </div>
      </section>

      {holder}
    </div>
  )
}

export default App
