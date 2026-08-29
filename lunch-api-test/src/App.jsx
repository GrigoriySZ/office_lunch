import { useState } from 'react'

const API_BASE = 'http://localhost:8000';

function App() {
  
  const [responseLog, setResponseLog] = useState('');
  const [username, setUsername] = useState('Grigoriy');
  const [email, setEmail] = useState('email@example.com');
  const [creatorId, setCreatorId] = useState(1);
  const [restaurantName, setRestaurantName] = useState('Meat Bar');
  const [deadline, setDeadline] = useState('2026-12-31T18:00:00');
  const [sessionId, setSessionId] = useState(1);
  const [newStatus, setNewStatus] = useState('ordered');
  const [itemName, setItemName] = useState('Бургер');
  const [itemPrice, setItemPrice] = useState(580);
  const [userId, setUserId] = useState(1);
  const [menuItem, setMenuItem] = useState(1);
  const [quantity, setQuantity] = useState(3);
  const [orderItemId, setOrderItemId] = useState(1);

  const makeRequest = async (url, method='GET', body=null) => {
    try {
      const options ={
        method, 
        headers: {'Content-Type': 'application/json'},
      };
      if (body) options.body = JSON.stringify(body);
      const res = await fetch(`${API_BASE}${url}`, options);
      const data = await res.json();

      setResponseLog(JSON.stringify({
        status: res.status,
        statusText: res.statusText, 
        data: data
      }, null, 2));
    } catch (err) {
      setResponseLog(JSON.stringify({
        error: err.message
      }, null, 2))
    } 
  };

  return (
    <div style={{
      padding: '20px', fontFamily: 'monospace', maxWidth: '1100px',margin: '0 auto'}}
    >
      <h1>Тестирование API "Офисный обед"</h1>
      <div
        style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}
      >
        {/* LEFT COL: Controls */}
        <div
          style={{display: 'flex', flexDirection: 'column', gap: '15px'}}
        >
          {/* 1. Пользователи */}
          <fieldset
            style={{border: '1px solid #ccc', padding: '10px'}}
          >
            <legend>1. Пользователи (/users)</legend>
            <button onClick={() => makeRequest('/users/')}>
              GET /users
            </button>

            <hr />

            <input 
              placeholder='Username'
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
            <input 
              placeholder='Email'
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button onClick={()=>makeRequest('/users/', 'POST', {username, email})}>
              POST /users
            </button>
          </fieldset>
          
          {/* 2. Сессии */}
          <fieldset
            style={{border: '1px solid #ccc', padding: '10px'}}
          >
            <legend>2. Сессии (/sessions)</legend>
            <button onClick={() => makeRequest('/sessions/')}>
              GET /sessions
            </button>

            <hr />

            <input 
              type='number'
              placeholder='Creator ID'
              value={creatorId}
              onChange={e => setCreatorId(Number(e.target.value))}
            />
            <input 
              type='text'
              placeholder='Ресторан'
              value={restaurantName}
              onChange={e => setRestaurantName(e.target.value)}
            />
            <input 
              type='text'
              placeholder='Дедлайн (ISO)'
              value={deadline}
              onChange={e => setDeadline(e.target.value)}
            />
            <button onClick={() => makeRequest('/sessions/', 'POST', {
              creator_id: creatorId, 
              restaurant_name: restaurantName,
              deadline: deadline
            })}>
              POST /sessions
            </button>

            <hr />
            
            <input
              type='number'
              placeholder='Session ID'
              value={sessionId}
              onChange={e => setSessionId(Number(e.target.value))}
            />
            <button
              onClick={() => makeRequest(`/sessions/${sessionId}`,  )}
            >
              GET /sessions/{'{id}'}
            </button>

            <hr />
            <input
              type='number'
              placeholder='Session ID'
              value={sessionId}
              onChange={e => setSessionId(Number(e.target.value))}
            />
            <select
              value={newStatus}
              onChange={e => setNewStatus(e.target.value)}
            >
              <option value="active">active</option>
              <option value="ordered">ordered</option>
              <option value="delivered">delivered</option>
              <option value="cancelled">cancelled</option>
            </select>
            <button
              onClick={() => makeRequest(`/sessions/${sessionId}/status`, 'PATCH', {status: newStatus})}
            >
              PATCH /sessions/{'{session_id}'}/status
            </button>
          </fieldset>
          
          {/* 3. Меню */}
          <fieldset
            style={{border: '1px solid #ccc', padding: '10px'}}
          >
            <legend>3. Меню (/sessions/{'{session_id}'}/menu)</legend>
            <input
              type='number'
              placeholder='Session ID'
              value={sessionId}
              onChange={e => setSessionId(Number(e.target.value))}
            />
            <input
              type='text'
              placeholder='Item Name'
              value={itemName}
              onChange={e => setItemName(e.target.value)}
            />
            <input
              type='number'
              step='0.01'
              placeholder='Item price'
              value={itemPrice}
              onChange={e => setItemPrice(Number(e.target.value))}
            />

            <button
              onClick={() => makeRequest(`/sessions/${sessionId}/menu`, 'POST', 
                [{name: itemName, price: itemPrice},]
              )}
            >
              POST /sessions/{'{session_id}'}/menu
            </button>
          </fieldset>
          
          {/* 4. Корзина заказа */}
          <fieldset
            style={{border: '1px solid #ccc', padding: '10px'}}
          >
            <legend>4. Корзина заказа (/orders)</legend>
            <input
              type='number'
              placeholder='User ID'
              value={userId}
              onChange={e => setUserId(Number(e.target.value))}
            />
            <input 
              type='number'
              placeholder='Menu ID'
              value={menuItem}
              onChange={e => setMenuItem(Number(e.target.value))}
            />
            <input 
              type='number'
              step='1'
              placeholder='Quantity'
              value={quantity}
              onChange={e => setQuantity(Number(e.target.value))}
            />
            
            <button
              onClick={() => makeRequest(`/orders`, 'POST', 
                {user_id: userId, menu_item_id: menuItem, quantity: quantity}
              )}
            >
              POST /orders
            </button>

            <hr /> 

            <input 
              type='number'
              placeholder='Order Item ID'
              value={orderItemId}
              onChange={e => setOrderItemId(Number(e.target.value))}
            />
            
            <button
              onClick={() => makeRequest(`/orders/${orderItemId}`, 'DELETE', 
                {order_item_id: orderItemId}
              )}
            >
              DELETE /orders/{'{order_item_id}'}
            </button>
          </fieldset>

          {/* 5. Отчеты */}
          <fieldset
            style={{border: '1px solid #ccc', padding: '10px'}}
          >
            <legend>5. Отчеты (/sessions/{"{session_id}"}/summary)</legend>

            <input 
              type='number'
              placeholder='Session ID'
              value={sessionId}
              onChange={(e) => setSessionId(Number(e.target.value))}
            />
            
            <button
              onClick={() => makeRequest(`/sessions/${sessionId}/summary`, )}
            >
              GET /sessions/{"{session_id}"}/summary
            </button>
          </fieldset>

        </div>

        {/* RIGHT COL: Results */}
        <div>
          <h3>Ответ сервера (JSON Response)</h3>
          <pre style={{
            background: '#1e1e1e', color: '#00ff00', padding: '15px', borderRadius:'5px',
            maxHeight: '800px', overflow: 'auto'
          }}>
            {responseLog || '// Нажмите на любую кнопку для выполнения запроса'}
          </pre>
        </div>
      </div>
    </div>
  )
};

export default App
