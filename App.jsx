```jsx
import React, { useState } from "react";

const App = () => {
  const [activeTab, setActiveTab] = useState("summary");
  const [activeIncomeSub, setActiveIncomeSub] = useState(null);
  const [activeExpenseSub, setActiveExpenseSub] = useState(null);
  const [activeCreditCardSub, setActiveCreditCardSub] = useState(null);
  const [activeShopeeSub, setActiveShopeeSub] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear() + 543);

  const months = [
    "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
    "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
  ];

  const incomeTypes = [
    { id: "salary", name: "เงินเดือน", icon: "💼", color: "text-yellow-400" },
    { id: "other", name: "รายรับอื่น", icon: "💰", color: "text-green-400" },
  ];

  const creditCards = [
    { id: "bbl", name: "ธนาคารกรุงเทพฯ", color: "bg-red-600", textColor: "text-white" },
    { id: "kbank-visa-shopee", name: "กสิกร Visa Shopee", color: "bg-orange-500", textColor: "text-white" },
    { id: "kbank-visa-platinum", name: "กสิกร Visa Platinum", color: "bg-gray-800", textColor: "text-yellow-400" },
    { id: "kbank-mastercard", name: "กสิกร Mastercard", color: "bg-blue-700", textColor: "text-white" },
    { id: "ktb", name: "กรุงไทย", color: "bg-purple-600", textColor: "text-white" },
    { id: "firstchoice", name: "Firstchoice", color: "bg-pink-500", textColor: "text-white" },
    { id: "central", name: "CentralCard", color: "bg-blue-500", textColor: "text-white" },
  ];

  const shopeeOptions = [
    { id: "spaylater-utx", name: "sPayLater Utx", color: "bg-orange-500", textColor: "text-white" },
    { id: "easycash-utx", name: "EssyCash Utx", color: "bg-green-500", textColor: "text-white" },
    { id: "spaylater-note", name: "sPayLater Note", color: "bg-orange-400", textColor: "text-black" },
    { id: "easycash-note", name: "EasyCash Note", color: "bg-green-400", textColor: "text-black" },
    { id: "shopee-limitlater", name: "Shopee LimitLater", color: "bg-pink-500", textColor: "text-white" },
    { id: "lazada", name: "Lazada Laz7557", color: "bg-green-600", textColor: "text-white" },
    { id: "line-bk", name: "Line BK", color: "bg-green-500", textColor: "text-white" },
  ];

  const expenseItems = [
    { id: "water", name: "จ่ายค่าน้ำ", icon: "💧", color: "text-blue-400" },
    { id: "electricity", name: "จ่ายค่าไฟ", icon: "⚡", color: "text-yellow-400" },
    { id: "tuition", name: "จ่ายค่าเรียนหลาน", icon: "📚", color: "text-purple-400" },
    { id: "mother", name: "จ่ายให้แม่", icon: "👵", color: "text-pink-400" },
  ];

  const addTransaction = (type, category, amount, description) => {
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) return;
    
    const newTransaction = {
      id: Date.now(),
      type,
      category,
      amount: parseFloat(amount),
      description: description || category,
      date: new Date().toISOString(),
      month: selectedMonth,
      year: selectedYear,
    };
    
    setTransactions(prev => [...prev, newTransaction]);
    setAmount("");
    setDescription("");
  };

  const getTotalIncome = () => {
    return transactions
      .filter(t => t.type === 'income' && t.month === selectedMonth && t.year === selectedYear)
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getTotalExpense = () => {
    return transactions
      .filter(t => t.type === 'expense' && t.month === selectedMonth && t.year === selectedYear)
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getBalance = () => {
    return getTotalIncome() - getTotalExpense();
  };

  const getRecentTransactions = () => {
    return transactions
      .filter(t => t.month === selectedMonth && t.year === selectedYear)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Header */}
      <div className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            แอปบันทึกรายรับ-รายจ่าย
          </h1>
          
          {/* Month-Year Selector */}
          <div className="flex items-center justify-center space-x-2 mt-3">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
              {months.map((month, index) => (
                <option key={index} value={index + 1}>
                  {month}
                </option>
              ))}
            </select>
            
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
              {Array.from({ length: 10 }, (_, i) => selectedYear - 5 + i).map(year => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          
          <p className="text-sm text-gray-400 text-center mt-2">
            ดูข้อมูลสำหรับ {months[selectedMonth - 1]} {selectedYear}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex space-x-1 bg-gray-800/30 rounded-lg p-1 border border-gray-700">
          <button
            onClick={() => {
              setActiveTab("summary");
              setActiveIncomeSub(null);
              setActiveExpenseSub(null);
              setActiveCreditCardSub(null);
              setActiveShopeeSub(null);
            }}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-all duration-200 ${
              activeTab === "summary"
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white hover:bg-gray-700/50"
            }`}
          >
            สรุปยอด
          </button>
          <button
            onClick={() => {
              setActiveTab("income");
              setActiveIncomeSub(null);
              setActiveExpenseSub(null);
              setActiveCreditCardSub(null);
              setActiveShopeeSub(null);
            }}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-all duration-200 ${
              activeTab === "income"
                ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white hover:bg-gray-700/50"
            }`}
          >
            รายรับ
          </button>
          <button
            onClick={() => {
              setActiveTab("expense");
              setActiveExpenseSub(null);
              setActiveIncomeSub(null);
              setActiveCreditCardSub(null);
              setActiveShopeeSub(null);
            }}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-all duration-200 ${
              activeTab === "expense"
                ? "bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white hover:bg-gray-700/50"
            }`}
          >
            รายจ่าย
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-4 py-4 space-y-6">
        {/* Summary Tab */}
        {activeTab === "summary" && (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-2xl p-6 border border-gray-700">
                <h2 className="text-lg font-semibold text-gray-300 mb-4">ยอดรวม {months[selectedMonth - 1]} {selectedYear}</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-green-400 font-medium">รายรับทั้งหมด</span>
                    <span className="text-green-300 font-bold">{formatCurrency(getTotalIncome())}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-red-400 font-medium">รายจ่ายทั้งหมด</span>
                    <span className="text-red-300 font-bold">{formatCurrency(getTotalExpense())}</span>
                  </div>
                  <div className="border-t border-gray-700 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-bold">ยอดคงเหลือ</span>
                      <span className={`font-bold ${getBalance() >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                        {formatCurrency(getBalance())}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold mb-4 text-gray-200">รายการล่าสุด</h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {getRecentTransactions().length === 0 ? (
                  <p className="text-gray-400 text-center py-4">ยังไม่มีรายการในเดือนนี้</p>
                ) : (
                  getRecentTransactions().map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg border border-gray-600">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          transaction.type === 'income' ? 'bg-green-500/20' : 'bg-red-500/20'
                        }`}>
                          <span className={`text-sm ${
                          transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
                        }`}>
                            {transaction.type === 'income' ? '↑' : '↓'}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{transaction.description}</p>
                          <p className="text-xs text-gray-400">
                            {new Date(transaction.date).toLocaleDateString('th-TH')}
                          </p>
                        </div>
                      </div>
                      <span className={`font-semibold ${
                        transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {formatCurrency(transaction.amount)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Income Tab */}
        {activeTab === "income" && (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-xl font-bold text-green-400 mb-2">บันทึกรายรับ</h2>
              <p className="text-gray-400 text-sm">เลือกประเภทรายรับ</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {incomeTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setActiveIncomeSub(type.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    activeIncomeSub === type.id
                      ? 'border-green-500 bg-green-500/20'
                      : 'border-gray-600 hover:border-gray-500 bg-gray-800/50 hover:bg-gray-700/50'
                  }`}
                >
                  <div className="text-2xl mb-2">{type.icon}</div>
                  <div className={`${type.color} font-medium text-sm`}>{type.name}</div>
                </button>
              ))}
            </div>

            {activeIncomeSub && (
              <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 animate-in slide-in-from-bottom-4 duration-300">
                <h3 className="text-lg font-semibold mb-4 text-white">
                  {incomeTypes.find(t => t.id === activeIncomeSub)?.name}
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      จำนวนเงิน (บาท)
                    </label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      รายละเอียด (ไม่จำเป็น)
                    </label>
                    <input
                      type="text"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="เช่น เงินเดือนประจำเดือน"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                    />
                  </div>

                  <button
                    onClick={() => addTransaction('income', incomeTypes.find(t => t.id === activeIncomeSub)?.name, amount, description)}
                    disabled={!amount || isNaN(amount) || parseFloat(amount) <= 0}
                    className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-lg hover:from-green-500 hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                  >
                    บันทึก
                  </button>
                </div>
              </div>
            )}

            {/* Total Income Button */}
            <button
              onClick={() => {
                setActiveTab("summary");
                setActiveIncomeSub(null);
              }}
              className="w-full py-4 bg-gradient-to-r from-green-700 to-emerald-700 text-white font-bold rounded-2xl border border-green-600 hover:from-green-600 hover:to-emerald-600 transition-all duration-200 shadow-lg"
            >
              รวมรายรับ: {formatCurrency(getTotalIncome())}
            </button>
          </div>
        )}

        {/* Expense Tab */}
        {activeTab === "expense" && (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-xl font-bold text-red-400 mb-2">บันทึกรายจ่าย</h2>
              <p className="text-gray-400 text-sm">เลือกประเภทรายจ่าย</p>
            </div>

            {!activeExpenseSub && !activeCreditCardSub && !activeShopeeSub && (
              <div className="grid grid-cols-2 gap-3">
                {expenseItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveExpenseSub(item.id)}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      activeExpenseSub === item.id
                        ? 'border-red-500 bg-red-500/20'
                        : 'border-gray-600 hover:border-gray-500 bg-gray-800/50 hover:bg-gray-700/50'
                    }`}
                  >
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className={`${item.color} font-medium text-sm`}>{item.name}</div>
                  </button>
                ))}
                
                <button
                  onClick={() => setActiveCreditCardSub('credit')}
                  className="p-4 rounded-xl border-2 border-gray-600 hover:border-blue-500 bg-gray-800/50 hover:bg-gray-700/50 transition-all duration-200"
                >
                  <div className="text-2xl mb-2">💳</div>
                  <div className="text-blue-400 font-medium text-sm">บัตรเครดิต</div>
                </button>
                
                <button
                  onClick={() => setActiveShopeeSub('shopee')}
                  className="p-4 rounded-xl border-2 border-gray-600 hover:border-orange-500 bg-gray-800/50 hover:bg-gray-700/50 transition-all duration-200"
                >
                  <div className="text-2xl mb-2">🛒</div>
                  <div className="text-orange-400 font-medium text-sm">Shopee</div>
                </button>
              </div>
            )}

            {/* Credit Card Submenu */}
            {activeCreditCardSub === 'credit' && (
              <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 animate-in slide-in-from-bottom-4 duration-300">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-blue-400">บัตรเครดิต</h3>
                  <button
                    onClick={() => setActiveCreditCardSub(null)}
                    className="text-gray-400 hover:text-white text-sm"
                  >
                    ย้อนกลับ
                  </button>
                </div>
                
                <div className="grid gap-3">
                  {creditCards.map((card) => (
                    <button
                      key={card.id}
                      onClick={() => setActiveCreditCardSub(card.id)}
                      className={`${card.color} ${card.textColor} p-4 rounded-xl text-left font-medium hover:opacity-90 transition-all duration-200 transform hover:scale-105`}
                    >
                      {card.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Shopee Submenu */}
            {activeShopeeSub === 'shopee' && (
              <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 animate-in slide-in-from-bottom-4 duration-300">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-orange-400">Shopee</h3>
                  <button
                    onClick={() => setActiveShopeeSub(null)}
                    className="text-gray-400 hover:text-white text-sm"
                  >
                    ย้อนกลับ
                  </button>
                </div>
                
                <div className="grid gap-3">
                  {shopeeOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setActiveShopeeSub(option.id)}
                      className={`${option.color} ${option.textColor} p-4 rounded-xl text-left font-medium hover:opacity-90 transition-all duration-200 transform hover:scale-105`}
                    >
                      {option.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Individual Credit Card/Shopee Entry */}
            {(activeCreditCardSub && activeCreditCardSub !== 'credit') || 
             (activeShopeeSub && activeShopeeSub !== 'shopee') ? (
              <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 animate-in slide-in-from-bottom-4 duration-300">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">
                    {creditCards.find(c => c.id === activeCreditCardSub)?.name || 
                     shopeeOptions.find(s => s.id === activeShopeeSub)?.name}
                  </h3>
                  <button
                    onClick={() => {
                      setActiveCreditCardSub('credit');
                      setActiveShopeeSub('shopee');
                    }}
                    className="text-gray-400 hover:text-white text-sm"
                  >
                    ย้อนกลับ
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      จำนวนเงิน (บาท)
                    </label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      รายละเอียด (ไม่จำเป็น)
                    </label>
                    <input
                      type="text"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="เช่น ซื้อสินค้าออนไลน์"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                    />
                  </div>

                  <button
                    onClick={() => {
                      const cardName = creditCards.find(c => c.id === activeCreditCardSub)?.name ||
                                     shopeeOptions.find(s => s.id === activeShopeeSub)?.name;
                      addTransaction('expense', cardName, amount, description);
                    }}
                    disabled={!amount || isNaN(amount) || parseFloat(amount) <= 0}
                    className="w-full py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white font-semibold rounded-lg hover:from-red-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                  >
                    บันทึก
                  </button>
                </div>
              </div>
            ) : null}

            {/* Regular Expense Entry */}
            {activeExpenseSub && !activeCreditCardSub && !activeShopeeSub && (
              <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 animate-in slide-in-from-bottom-4 duration-300">
                <h3 className="text-lg font-semibold mb-4 text-white">
                  {expenseItems.find(e => e.id === activeExpenseSub)?.name}
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      จำนวนเงิน (บาท)
                    </label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      รายละเอียด (ไม่จำเป็น)
                    </label>
                    <input
                      type="text"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="เช่น ค่าน้ำเดือนนี้"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                    />
                  </div>

                  <button
                    onClick={() => addTransaction('expense', expenseItems.find(e => e.id === activeExpenseSub)?.name, amount, description)}
                    disabled={!amount || isNaN(amount) || parseFloat(amount) <= 0}
                    className="w-full py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white font-semibold rounded-lg hover:from-red-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                  >
                    บันทึก
                  </button>
                </div>
              </div>
            )}

            {/* Total Expense Button */}
            <button
              onClick={() => {
                setActiveTab("summary");
                setActiveExpenseSub(null);
                setActiveCreditCardSub(null);
                setActiveShopeeSub(null);
              }}
              className="w-full py-4 bg-gradient-to-r from-red-700 to-pink-700 text-white font-bold rounded-2xl border border-red-600 hover:from-red-600 hover:to-pink-600 transition-all duration-200 shadow-lg"
            >
              รวมรายจ่าย: {formatCurrency(getTotalExpense())}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
```
