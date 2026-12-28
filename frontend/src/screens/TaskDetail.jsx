import { useParams } from 'react-router-dom'

export default function TaskDetail() {
  const { taskId } = useParams()
  return <h1 className="h3">Task {taskId}</h1>
}
