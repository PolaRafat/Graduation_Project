// Temporary test file to check if basic rendering works
import { Link } from 'react-router-dom'

const HomeTest = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold mb-4">Test Page</h1>
      <p>If you see this, React is working!</p>
      <Link to="/login" className="text-blue-600 underline">Go to Login</Link>
    </div>
  )
}

export default HomeTest

