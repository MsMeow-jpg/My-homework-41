import { use } from 'react'

function MessageComponent({ messagePromise }) {
  const message = use(messagePromise)

  return (
    <div className="message-box">
      <h2>Message from Promise</h2>
      <p>{message}</p>
    </div>
  )
}

export default MessageComponent