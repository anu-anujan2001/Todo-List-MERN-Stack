import { use, useEffect, useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [todos, setTodos] = useState([])
  const [error,setError] = useState("")
  const [success,setSuccess] = useState("")
  const apiUrl = "http://localhost:3000"

  const handleSubmit = () => {
    
    if(name.trim() !== '' && email.trim() !== '') {
      fetch(apiUrl+'/user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email }),
      }).then((res) => {
        if(res.ok) {
          setTodos([...todos, { name, email }])
          setSuccess('User added successfully')
          setName('')
          setEmail('')
        }
        else {
          setError('Failed to add user')
        }
      })
    }
  }

  useEffect(() => {
    fetch(apiUrl+'/users')
      .then((res) => res.json())
      .then((data) => {
        setTodos(data.users)
      })
      .catch((err) => {
        setError('Failed to fetch users')
      })

  }, [])



  return (
  <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-gray-100 py-10 px-4">
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
        <div className="bg-green-600 text-white px-8 py-6">
          <h1 className="text-3xl md:text-4xl font-bold">
            ToDo Project with MERN Stack
          </h1>
          <p className="text-green-100 mt-2 text-sm md:text-base">
            Add and manage users easily
          </p>
        </div>

        <div className="p-8">
          {success && (
            <p className="mb-4 rounded-lg bg-green-100 text-green-700 px-4 py-3 font-medium">
              {success}
            </p>
          )}

          {error && (
            <p className="mb-4 rounded-lg bg-red-100 text-red-700 px-4 py-3 font-medium">
              {error}
            </p>
          )}

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
            Add User
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-gray-300 rounded-xl px-4 py-4 text-lg outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />

            <input
              type="text"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 rounded-xl px-4 py-4 text-lg outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />

            <button
              onClick={handleSubmit}
              className="bg-gray-900 text-white text-lg font-semibold px-6 py-4 rounded-xl hover:bg-black transition shadow-md"
            >
              Submit
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
          User List
        </h2>

        {todos.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-10 text-center shadow-sm">
            <p className="text-gray-500 text-lg">No users added yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {todos.map((todo, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-800">
                    {todo.name}
                  </h3>
                  <p className="text-gray-600 mt-1">{todo.email}</p>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-red-500 text-white px-4 py-2.5 rounded-xl font-medium hover:bg-red-600 transition" onClick={() => {
                    fetch(apiUrl+'/user/'+todo._id, {
                      method: 'DELETE',
                    }).then((res) => {
                      if(res.ok) {
                        setTodos(todos.filter((t) => t._id !== todo._id))
                        setSuccess('User deleted successfully')
                      }
                      else {
                        setError('Failed to delete user')
                      }
                    })
                  }}> 
                    Delete
                  </button>
                  <button className="flex-1 bg-blue-500 text-white px-4 py-2.5 rounded-xl font-medium hover:bg-blue-600 transition" onClick={() => {
                    const newName = prompt('Enter new name', todo.name)
                    const newEmail = prompt('Enter new email', todo.email)
                    if(newName && newEmail) {
                      fetch(apiUrl+'/user/'+todo._id, {
                        method: 'PUT',
                        headers: {
                          'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ name: newName, email: newEmail }),
                      }).then((res) => {
                        if(res.ok) {
                          setTodos(todos.map((t) => t._id === todo._id ? { ...t, name: newName, email: newEmail } : t))
                          setSuccess('User updated successfully')
                        }
                        else {
                          setError('Failed to update user')
                        }
                      })
                    }
                  }}>
                    Update
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
)
}

export default App