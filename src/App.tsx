// import { useState, useEffect } from "react";
// import "./App.css";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import jsPDF from "jspdf";
// import "jspdf-autotable";
// import {
//   PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
//   LineChart, Line, XAxis, YAxis, CartesianGrid
// } from "recharts";

// interface Transaction {
//   date: string;
//   type: "income" | "expense";
//   category: string;
//   amount: number;
//   note: string;
// }

// function App() {
//   const [transactions, setTransactions] = useState<Transaction[]>([]);
//   const [editingIndex, setEditingIndex] = useState<number | null>(null);
//   const [form, setForm] = useState<Transaction>({
//     date: "",
//     type: "income",
//     category: "",
//     amount: 0,
//     note: "",
//   });

//   // load/save localStorage
//   useEffect(() => {
//     const saved = localStorage.getItem("transactions");
//     if (saved) setTransactions(JSON.parse(saved));
//   }, []);
//   useEffect(() => {
//     localStorage.setItem("transactions", JSON.stringify(transactions));
//   }, [transactions]);

//   const resetForm = () => {
//     setForm({ date: "", type: "income", category: "", amount: 0, note: "" });
//     setEditingIndex(null);
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!form.date || !form.category || form.amount <= 0) return;
//     if (editingIndex !== null) {
//       const updated = [...transactions];
//       updated[editingIndex] = form;
//       setTransactions(updated);
//     } else {
//       setTransactions([...transactions, form]);
//     }
//     resetForm();
//   };

//   const handleEdit = (i: number) => {
//     setForm(transactions[i]);
//     setEditingIndex(i);
//   };

//   const handleDelete = (i: number) => {
//     if (confirm("Bạn có chắc muốn xóa giao dịch này?")) {
//       setTransactions(transactions.filter((_, idx) => idx !== i));
//     }
//   };

//   // thống kê
//   const totalIncome = transactions
//     .filter((t) => t.type === "income")
//     .reduce((sum, t) => sum + t.amount, 0);
//   const totalExpense = transactions
//     .filter((t) => t.type === "expense")
//     .reduce((sum, t) => sum + t.amount, 0);
//   const balance = totalIncome - totalExpense;

//   // xuất excel
//   const exportExcel = () => {
//     const ws = XLSX.utils.json_to_sheet(transactions);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Transactions");
//     const buf = XLSX.write(wb, { bookType: "xlsx", type: "array" });
//     saveAs(new Blob([buf], { type: "application/octet-stream" }), "transactions.xlsx");
//   };

//   // xuất pdf
//   const exportPDF = () => {
//     const doc = new jsPDF();
//     doc.text("Báo cáo Thu Chi", 14, 15);
//     (doc as any).autoTable({
//       startY: 20,
//       head: [["Ngày", "Loại", "Danh mục", "Số tiền", "Ghi chú"]],
//       body: transactions.map((t) => [
//         t.date,
//         t.type === "income" ? "Thu" : "Chi",
//         t.category,
//         t.amount.toLocaleString(),
//         t.note,
//       ]),
//     });
//     doc.save("transactions.pdf");
//   };

//   // dữ liệu pie chart
//   const pieData = [
//     { name: "Thu", value: totalIncome },
//     { name: "Chi", value: totalExpense },
//   ];
//   const COLORS = ["#28a745", "#dc3545"];

//   // dữ liệu line chart (theo ngày)
//   const lineData = transactions.map((t) => ({
//     date: t.date,
//     income: t.type === "income" ? t.amount : 0,
//     expense: t.type === "expense" ? t.amount : 0,
//   }));

//   return (
//     <div className="container">
//       <h1>📊 Quản lý Thu Chi</h1>

//       {/* thống kê */}
//       <div className="stats">
//         <p>Thu: <span className="income">{totalIncome.toLocaleString()} đ</span></p>
//         <p>Chi: <span className="expense">{totalExpense.toLocaleString()} đ</span></p>
//         <p>Số dư: <b>{balance.toLocaleString()} đ</b></p>
//       </div>

//       {/* nút xuất */}
//       <div className="export">
//         <button onClick={exportExcel}>📥 Xuất Excel</button>
//         <button onClick={exportPDF}>📄 Xuất PDF</button>
//       </div>

//       {/* form */}
//       <form onSubmit={handleSubmit} className="form">
//         <input type="date" value={form.date}
//           onChange={(e) => setForm({ ...form, date: e.target.value })} required />
//         <select value={form.type}
//           onChange={(e) => setForm({ ...form, type: e.target.value as "income" | "expense" })}>
//           <option value="income">Thu</option>
//           <option value="expense">Chi</option>
//         </select>
//         <input type="text" placeholder="Danh mục"
//           value={form.category}
//           onChange={(e) => setForm({ ...form, category: e.target.value })} required />
//         <input type="number" placeholder="Số tiền"
//           value={form.amount}
//           onChange={(e) => setForm({ ...form, amount: parseFloat(e.target.value) || 0 })} required />
//         <input type="text" placeholder="Ghi chú"
//           value={form.note}
//           onChange={(e) => setForm({ ...form, note: e.target.value })} />
//         <button type="submit">{editingIndex !== null ? "Cập nhật" : "Thêm"}</button>
//         {editingIndex !== null && <button type="button" onClick={resetForm} className="cancel">Hủy</button>}
//       </form>

//       {/* bảng */}
//       <table>
//         <thead>
//           <tr>
//             <th>Ngày</th>
//             <th>Loại</th>
//             <th>Danh mục</th>
//             <th>Số tiền</th>
//             <th>Ghi chú</th>
//             <th>Hành động</th>
//           </tr>
//         </thead>
//         <tbody>
//           {transactions.length > 0 ? (
//             transactions.map((t, i) => (
//               <tr key={i}>
//                 <td>{t.date}</td>
//                 <td className={t.type}>{t.type === "income" ? "Thu" : "Chi"}</td>
//                 <td>{t.category}</td>
//                 <td>{t.amount.toLocaleString()} đ</td>
//                 <td>{t.note}</td>
//                 <td>
//                   <button onClick={() => handleEdit(i)}>✏️</button>
//                   <button onClick={() => handleDelete(i)}>🗑️</button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr><td colSpan={6}>Chưa có giao dịch nào</td></tr>
//           )}
//         </tbody>
//       </table>

//       {/* biểu đồ */}
//       <div className="charts">
//         <div className="chart">
//           <h3>Tỉ lệ Thu / Chi</h3>
//           <ResponsiveContainer width="100%" height={250}>
//             <PieChart>
//               <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80}>
//                 {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
//               </Pie>
//               <Tooltip />
//               <Legend />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         <div className="chart">
//           <h3>Thu Chi theo ngày</h3>
//           <ResponsiveContainer width="100%" height={250}>
//             <LineChart data={lineData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="date" />
//               <YAxis />
//               <Tooltip />
//               <Legend />
//               <Line type="monotone" dataKey="income" stroke="#28a745" />
//               <Line type="monotone" dataKey="expense" stroke="#dc3545" />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;



/////// fix 0409/////// fix 0409
/////// fix 0409
/////// fix 0409
/////// fix 0409
/////// fix 0409

import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Legend,
  Line,
} from 'recharts';
// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   LineChart,
//   Line,
//   CartesianGrid,
//   XAxis,
//   YAxis,
//   Legend,
// } from "recharts";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

type Transaction = {
  id: number;
  name: string;
  amount: number;
  type: "Thu nhập" | "Chi tiêu";
  source: "Tài khoản" | "Tiền mặt";
  date: string;
};

const STORAGE_KEY = "transactions_v3";
const COLORS = ["#06b6d4", "#f97316", "#8b5cf6", "#ef4444"];

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [type, setType] = useState<"Thu nhập" | "Chi tiêu">("Thu nhập");
  const [source, setSource] = useState<"Tài khoản" | "Tiền mặt">("Tài khoản");
  const [date, setDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );

  const [filterMonth, setFilterMonth] = useState<string>(
    String(new Date().getMonth() + 1).padStart(2, "0")
  );
  const [filterYear, setFilterYear] = useState<string>(
    String(new Date().getFullYear())
  );

  ///update
  // 🆕 State cho modal chỉnh sửa
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  //update end

  // ✅ Lưu vào localStorage khi thay đổi
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  // ➕ Thêm giao dịch
  const addTransaction = () => {
    if (!name || amount <= 0) return;
    const newTransaction: Transaction = {
      id: Date.now(),
      name,
      amount,
      type,
      source,
      date,
    };
    setTransactions([...transactions, newTransaction]);
    setName("");
    setAmount(0);
  };

  // ❌ Xóa giao dịch
  const deleteTransaction = (id: number) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };


  //update
  // ✏️ Mở modal sửa
  const openEditModal = (transaction: Transaction) => {
    setEditingTransaction({ ...transaction });
  };
  // 💾 Lưu chỉnh sửa
  const saveEdit = () => {
    if (!editingTransaction) return;
    setTransactions(
      transactions.map((t) =>
        t.id === editingTransaction.id ? editingTransaction : t
      )
    );
    setEditingTransaction(null);
  };
  ///update end

  // 🔍 Lọc theo tháng/năm
  const filteredTransactions = transactions.filter((t) => {
    const d = new Date(t.date);
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const y = String(d.getFullYear());
    return m === filterMonth && y === filterYear;
  });

  // 📊 Tính toán dữ liệu
  const totalIncome = filteredTransactions
    .filter((t) => t.type === "Thu nhập")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = filteredTransactions
    .filter((t) => t.type === "Chi tiêu")
    .reduce((sum, t) => sum + t.amount, 0);

  const incomeBySource = ["Tài khoản", "Tiền mặt"].map((s) => ({
    name: s,
    value: filteredTransactions
      .filter((t) => t.type === "Thu nhập" && t.source === s)
      .reduce((sum, t) => sum + t.amount, 0),
  }));

  const expenseBySource = ["Tài khoản", "Tiền mặt"].map((s) => ({
    name: s,
    value: filteredTransactions
      .filter((t) => t.type === "Chi tiêu" && t.source === s)
      .reduce((sum, t) => sum + t.amount, 0),
  }));

  const cashflowOverTime = filteredTransactions.map((t) => ({
    date: t.date,
    income: t.type === "Thu nhập" ? t.amount : 0,
    expense: t.type === "Chi tiêu" ? t.amount : 0,
  }));

  // 📥 Xuất Excel
  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredTransactions);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");
    XLSX.writeFile(workbook, "transactions.xlsx");
  };

  // 📥 Xuất PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Báo cáo Thu Chi", 14, 16);
    (doc as any).autoTable({
      head: [["Tên", "Loại", "Nguồn", "Số tiền", "Ngày"]],
      body: filteredTransactions.map((t) => [
        t.name,
        t.type,
        t.source,
        t.amount.toLocaleString("vi-VN"),
        t.date,
      ]),
    });
    doc.save("transactions.pdf");
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white p-6">
      <h1 className="text-3xl font-bold mb-5 text-cyan-400">💰 Quản lý thu chi</h1>

      {/* Bộ lọc + xuất file */}
      <div className="flex gap-3 mb-4">
        <select
          value={filterMonth}
          onChange={(e) => setFilterMonth(e.target.value)}
          className="text-black px-2 py-1 rounded"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={String(i + 1).padStart(2, "0")}>
              Tháng {i + 1}
            </option>
          ))}
        </select>
        <input
          type="number"
          value={filterYear}
          onChange={(e) => setFilterYear(e.target.value)}
          className="text-black px-2 py-1 rounded"
        />
        <button onClick={exportExcel} className="bg-green-600 px-3 py-1 rounded">
          Xuất Excel
        </button>
        <button onClick={exportPDF} className="bg-red-600 px-3 py-1 rounded">
          Xuất PDF
        </button>
      </div>

      {/* update biểu đồ */}


      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
        {/* Biểu đồ 1: Tổng quan */}
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg mx-auto w-full max-w-xs md:max-w-md" style={{ height: 280 }}>
          <h2 className="text-xl mb-2 text-cyan-300">Tổng quan</h2>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={[
                  { name: "Thu nhập", value: totalIncome },
                  { name: "Chi tiêu", value: totalExpense },
                ]}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius="80%"
                label
              >
                <Cell fill="#06b6d4" />
                <Cell fill="#ef4444" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Biểu đồ 2: Thu nhập theo nguồn */}
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg mx-auto w-full max-w-xs md:max-w-md" style={{ height: 280 }}>
          <h2 className="text-xl mb-2 text-green-300">Thu nhập theo nguồn</h2>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={incomeBySource}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius="80%"
                label
              >
                {incomeBySource.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Biểu đồ 3: Chi tiêu theo nguồn */}
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg mx-auto w-full max-w-xs md:max-w-md" style={{ height: 280 }}>
          <h2 className="text-xl mb-2 text-orange-300">Chi tiêu theo nguồn</h2>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={expenseBySource}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius="80%"
                label
              >
                {expenseBySource.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Biểu đồ 4: Dòng tiền theo thời gian */}
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg mx-auto w-full max-w-xs md:max-w-md" style={{ height: 280 }}>
          <h2 className="text-xl mb-2 text-purple-300">Dòng tiền theo thời gian</h2>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={cashflowOverTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="income" stroke="#06b6d4" />
              <Line type="monotone" dataKey="expense" stroke="#ef4444" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* update biểu dồ end */}

      {/* Biểu đồ */}
      {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
          <h2 className="text-xl mb-2 text-cyan-300">Tổng quan</h2>
          <PieChart width={300} height={250}>
            <Pie
              data={[
                { name: "Thu nhập", value: totalIncome },
                { name: "Chi tiêu", value: totalExpense },
              ]}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              <Cell fill="#06b6d4" />
              <Cell fill="#ef4444" />
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
          <h2 className="text-xl mb-2 text-green-300">Thu nhập theo nguồn</h2>
          <PieChart width={300} height={250}>
            <Pie
              data={incomeBySource}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {incomeBySource.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
          <h2 className="text-xl mb-2 text-orange-300">Chi tiêu theo nguồn</h2>
          <PieChart width={300} height={250}>
            <Pie
              data={expenseBySource}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {expenseBySource.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
          <h2 className="text-xl mb-2 text-purple-300">Dòng tiền theo thời gian</h2>
          <LineChart width={400} height={250} data={cashflowOverTime}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="income" stroke="#06b6d4" />
            <Line type="monotone" dataKey="expense" stroke="#ef4444" />
          </LineChart>
        </div>
      </div> */}


      {/* update */}
      {/* Form thêm */}
      <div className="mb-6 bg-gray-800 p-4 rounded-lg shadow-lg">
        <h2 className="text-xl mb-2 text-yellow-300">Thêm giao dịch</h2>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Tên khoản"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-black px-2 py-1 rounded"
          />
          <input
            type="number"
            placeholder="Số tiền"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="text-black px-2 py-1 rounded"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as any)}
            className="text-black px-2 py-1 rounded"
          >
            <option value="Thu nhập">Thu nhập</option>
            <option value="Chi tiêu">Chi tiêu</option>
          </select>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value as any)}
            className="text-black px-2 py-1 rounded"
          >
            <option value="Tài khoản">Tài khoản</option>
            <option value="Tiền mặt">Tiền mặt</option>
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="text-black px-2 py-1 rounded"
          />
          <button onClick={addTransaction} className="bg-green-500 px-3 py-1 rounded">
            Thêm
          </button>
        </div>
      </div>
      {/* update end  */}
      {/* Form thêm giao dịch */}
      {/* <div className="mb-6 bg-gray-800 p-4 rounded-lg shadow-lg">
        <h2 className="text-xl mb-2 text-yellow-300">Thêm giao dịch</h2>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Tên khoản"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-black px-2 py-1 rounded"
          />
          <input
            type="number"
            placeholder="Số tiền"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="text-black px-2 py-1 rounded"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as any)}
            className="text-black px-2 py-1 rounded"
          >
            <option value="Thu nhập">Thu nhập</option>
            <option value="Chi tiêu">Chi tiêu</option>
          </select>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value as any)}
            className="text-black px-2 py-1 rounded"
          >
            <option value="Tài khoản">Tài khoản</option>
            <option value="Tiền mặt">Tiền mặt</option>
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="text-black px-2 py-1 rounded"
          />
          <button onClick={addTransaction} className="bg-green-500 px-3 py-1 rounded">
            Thêm
          </button>
        </div>
      </div> */}

      {/* Danh sách giao dịch */}
      <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
        <h2 className="text-xl mb-2 text-pink-300">Danh sách giao dịch</h2>
        <table className="w-full text-center border border-gray-700">
          <thead>
            <tr className="bg-gray-700">
              <th className="border px-2">Tên</th>
              <th className="border px-2">Loại</th>
              <th className="border px-2">Nguồn</th>
              <th className="border px-2">Số tiền</th>
              <th className="border px-2">Ngày</th>
              <th className="border px-2">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => (
              <tr key={t.id}>
                <td className="border px-2">{t.name}</td>
                <td className="border px-2">{t.type}</td>
                <td className="border px-2">{t.source}</td>
                <td
                  className={`border px-2 ${t.type === "Thu nhập" ? "text-green-400" : "text-red-400"
                    }`}
                >
                  {t.amount.toLocaleString("vi-VN")} đ
                </td>
                <td className="border px-2">{t.date}</td>
                <td className="border px-2 flex gap-2 justify-center">
                  <button
                    onClick={() => openEditModal(t)}
                    className="bg-blue-500 px-2 py-1 rounded"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="bg-red-500 px-2 py-1 rounded"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🆕 Modal chỉnh sửa */}
      {editingTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl mb-4 text-blue-300">Chỉnh sửa giao dịch</h2>
            <div className="flex flex-col gap-2">
              <input
                type="text"
                value={editingTransaction.name}
                onChange={(e) =>
                  setEditingTransaction({ ...editingTransaction, name: e.target.value })
                }
                className="text-black px-2 py-1 rounded"
              />
              <input
                type="number"
                value={editingTransaction.amount}
                onChange={(e) =>
                  setEditingTransaction({
                    ...editingTransaction,
                    amount: Number(e.target.value),
                  })
                }
                className="text-black px-2 py-1 rounded"
              />
              <select
                value={editingTransaction.type}
                onChange={(e) =>
                  setEditingTransaction({
                    ...editingTransaction,
                    type: e.target.value as any,
                  })
                }
                className="text-black px-2 py-1 rounded"
              >
                <option value="Thu nhập">Thu nhập</option>
                <option value="Chi tiêu">Chi tiêu</option>
              </select>
              <select
                value={editingTransaction.source}
                onChange={(e) =>
                  setEditingTransaction({
                    ...editingTransaction,
                    source: e.target.value as any,
                  })
                }
                className="text-black px-2 py-1 rounded"
              >
                <option value="Tài khoản">Tài khoản</option>
                <option value="Tiền mặt">Tiền mặt</option>
              </select>
              <input
                type="date"
                value={editingTransaction.date}
                onChange={(e) =>
                  setEditingTransaction({ ...editingTransaction, date: e.target.value })
                }
                className="text-black px-2 py-1 rounded"
              />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setEditingTransaction(null)}
                className="bg-gray-500 px-3 py-1 rounded"
              >
                Hủy
              </button>
              <button
                onClick={saveEdit}
                className="bg-green-500 px-3 py-1 rounded"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
{/* Danh sách giao dịch 1 */ }
{/* <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
        <h2 className="text-xl mb-2 text-pink-300">Danh sách giao dịch</h2>
        <table className="w-full text-center border border-gray-700">
          <thead>
            <tr className="bg-gray-700">
              <th className="border px-2">Tên</th>
              <th className="border px-2">Loại</th>
              <th className="border px-2">Nguồn</th>
              <th className="border px-2">Số tiền</th>
              <th className="border px-2">Ngày</th>
              <th className="border px-2">Xóa</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => (
              <tr key={t.id}>
                <td className="border px-2">{t.name}</td>
                <td className="border px-2">{t.type}</td>
                <td className="border px-2">{t.source}</td>
                <td
                  className={`border px-2 ${
                    t.type === "Thu nhập" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {t.amount.toLocaleString("vi-VN")} đ
                </td>
                <td className="border px-2">{t.date}</td>
                <td className="border px-2">
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="bg-red-500 px-2 py-1 rounded"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App; */}

/////// fix 0409
/////// fix 0409
/////// fix 0409
/////// fix 0409
/////// fix 0409
/////// fix 0409

// import React, { useState, useEffect } from "react";

// function App() {
//   // ✅ Lấy dữ liệu từ localStorage khi app khởi chạy
//   const [transactions, setTransactions] = useState<any[]>(() => {
//     const saved = localStorage.getItem("transactions");
//     return saved ? JSON.parse(saved) : [];
//   });

//   const [input, setInput] = useState("");

//   // ✅ Mỗi lần transactions thay đổi -> lưu lại vào localStorage
//   useEffect(() => {
//     localStorage.setItem("transactions", JSON.stringify(transactions));
//   }, [transactions]);

//   const addTransaction = () => {
//     if (!input.trim()) return;
//     setTransactions([...transactions, { id: Date.now(), text: input }]);
//     setInput("");
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>💰 Transactions</h1>
//       <input
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         placeholder="Enter something..."
//       />
//       <button onClick={addTransaction}>Add</button>

//       <ul>
//         {transactions.map((t) => (
//           <li key={t.id}>{t.text}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;


// import { useState, useEffect } from "react";
// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   LineChart,
//   Line,
//   CartesianGrid,
//   XAxis,
//   YAxis,
//   Legend,
// } from "recharts";
// import * as XLSX from "xlsx";
// import jsPDF from "jspdf";
// import "jspdf-autotable";

// type Transaction = {
//   id: number;
//   name: string;
//   amount: number;
//   type: "Thu nhập" | "Chi tiêu";
//   source: "Tài khoản" | "Tiền mặt";
//   date: string; // YYYY-MM-DD
// };

// const STORAGE_KEY_OLD = "transactions";
// const STORAGE_KEY_NEW = "transactions_v3";

// const COLORS = ["#06b6d4", "#f97316", "#8b5cf6", "#ef4444"];

// function App() {
//   const [transactions, setTransactions] = useState<Transaction[]>([]);
//   const [name, setName] = useState("");
//   const [amount, setAmount] = useState<number>(0);
//   const [type, setType] = useState<"Thu nhập" | "Chi tiêu">("Thu nhập");
//   const [source, setSource] = useState<"Tài khoản" | "Tiền mặt">("Tài khoản");
//   const [date, setDate] = useState<string>(
//     new Date().toISOString().split("T")[0]
//   );

//   const [filterMonth, setFilterMonth] = useState<string>(
//     String(new Date().getMonth() + 1).padStart(2, "0")
//   );
//   const [filterYear, setFilterYear] = useState<string>(
//     String(new Date().getFullYear())
//   );

//   // 🚀 Migration từ transactions → transactions_v3
//   useEffect(() => {
//     if (!localStorage.getItem(STORAGE_KEY_NEW) && localStorage.getItem(STORAGE_KEY_OLD)) {
//       try {
//         const oldData = JSON.parse(localStorage.getItem(STORAGE_KEY_OLD) || "[]");
//         if (Array.isArray(oldData)) {
//           const migrated = oldData.map((t: any, idx: number) => ({
//             id: t.id ?? idx + 1,
//             name: t.name ?? "Không rõ",
//             amount: Number(t.amount) || 0,
//             type: t.type === "Thu nhập" ? "Thu nhập" : "Chi tiêu",
//             source: t.source ?? "Khác",
//             date: t.date ?? new Date().toISOString().split("T")[0],
//           }));
//           localStorage.setItem(STORAGE_KEY_NEW, JSON.stringify(migrated));
//           console.log("✅ Migration thành công: transactions → transactions_v3");
//         }
//       } catch (err) {
//         console.error("❌ Migration lỗi:", err);
//       }
//     }
//   }, []);

//   // Load dữ liệu từ LocalStorage (luôn ưu tiên v3)
//   useEffect(() => {
//     const stored = localStorage.getItem(STORAGE_KEY_NEW);
//     if (stored) setTransactions(JSON.parse(stored));
//   }, []);

//   // Lưu vào LocalStorage (v3)
//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY_NEW, JSON.stringify(transactions));
//   }, [transactions]);

//   // Thêm giao dịch
//   const addTransaction = () => {
//     if (!name || amount <= 0) return;
//     const newTransaction: Transaction = {
//       id: Date.now(),
//       name,
//       amount,
//       type,
//       source,
//       date,
//     };
//     setTransactions([...transactions, newTransaction]);
//     setName("");
//     setAmount(0);
//   };

//   // Xóa giao dịch
//   const deleteTransaction = (id: number) => {
//     setTransactions(transactions.filter((t) => t.id !== id));
//   };

//   // Lọc theo tháng/năm
//   const filteredTransactions = transactions.filter((t) => {
//     const d = new Date(t.date);
//     const m = String(d.getMonth() + 1).padStart(2, "0");
//     const y = String(d.getFullYear());
//     return m === filterMonth && y === filterYear;
//   });

//   // Tính toán dữ liệu
//   const totalIncome = filteredTransactions
//     .filter((t) => t.type === "Thu nhập")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const totalExpense = filteredTransactions
//     .filter((t) => t.type === "Chi tiêu")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const incomeBySource = ["Tài khoản", "Tiền mặt"].map((s) => ({
//     name: s,
//     value: filteredTransactions
//       .filter((t) => t.type === "Thu nhập" && t.source === s)
//       .reduce((sum, t) => sum + t.amount, 0),
//   }));

//   const expenseBySource = ["Tài khoản", "Tiền mặt"].map((s) => ({
//     name: s,
//     value: filteredTransactions
//       .filter((t) => t.type === "Chi tiêu" && t.source === s)
//       .reduce((sum, t) => sum + t.amount, 0),
//   }));

//   const cashflowOverTime = filteredTransactions.map((t) => ({
//     date: t.date,
//     income: t.type === "Thu nhập" ? t.amount : 0,
//     expense: t.type === "Chi tiêu" ? t.amount : 0,
//   }));

//   // Xuất Excel
//   const exportExcel = () => {
//     const worksheet = XLSX.utils.json_to_sheet(filteredTransactions);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");
//     XLSX.writeFile(workbook, "transactions.xlsx");
//   };

//   // Xuất PDF
//   const exportPDF = () => {
//     const doc = new jsPDF();
//     doc.text("Báo cáo Thu Chi", 14, 16);
//     (doc as any).autoTable({
//       head: [["Tên", "Loại", "Nguồn", "Số tiền", "Ngày"]],
//       body: filteredTransactions.map((t) => [
//         t.name,
//         t.type,
//         t.source,
//         t.amount,
//         t.date,
//       ]),
//     });
//     doc.save("transactions.pdf");
//   };

//   return (
//     <div className="bg-gray-900 min-h-screen text-white p-6">
//       <h1 className="text-3xl font-bold mb-5 text-cyan-400">Quản lý thu chi</h1>
//       {/* ... phần giao diện giữ nguyên như bạn đã có ... */}
//       <div className="flex gap-3 mb-4">
//         <select
//           value={filterMonth}
//           onChange={(e) => setFilterMonth(e.target.value)}
//           className="text-black px-2 py-1 rounded"
//         >
//           {Array.from({ length: 12 }, (_, i) => (
//             <option key={i + 1} value={String(i + 1).padStart(2, "0")}>
//               Tháng {i + 1}
//             </option>
//           ))}
//         </select>
//         <input
//           type="number"
//           value={filterYear}
//           onChange={(e) => setFilterYear(e.target.value)}
//           className="text-black px-2 py-1 rounded"
//         />
//         <button
//           onClick={exportExcel}
//           className="bg-green-600 px-3 py-1 rounded"
//         >
//           Xuất Excel
//         </button>
//         <button onClick={exportPDF} className="bg-red-600 px-3 py-1 rounded">
//           Xuất PDF
//         </button>
//       </div>

//       {/* Biểu đồ */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//         <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
//           <h2 className="text-xl mb-2 text-cyan-300">Tổng quan</h2>
//           <PieChart width={300} height={250}>
//             <Pie
//               data={[
//                 { name: "Thu nhập", value: totalIncome },
//                 { name: "Chi tiêu", value: totalExpense },
//               ]}
//               dataKey="value"
//               cx="50%"
//               cy="50%"
//               outerRadius={80}
//               label
//             >
//               <Cell fill="#06b6d4" />
//               <Cell fill="#ef4444" />
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </div>

//         <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
//           <h2 className="text-xl mb-2 text-green-300">Thu nhập theo nguồn</h2>
//           <PieChart width={300} height={250}>
//             <Pie
//               data={incomeBySource}
//               dataKey="value"
//               cx="50%"
//               cy="50%"
//               outerRadius={80}
//               label
//             >
//               {incomeBySource.map((_, i) => (
//                 <Cell key={i} fill={COLORS[i % COLORS.length]} />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </div>

//         <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
//           <h2 className="text-xl mb-2 text-orange-300">Chi tiêu theo nguồn</h2>
//           <PieChart width={300} height={250}>
//             <Pie
//               data={expenseBySource}
//               dataKey="value"
//               cx="50%"
//               cy="50%"
//               outerRadius={80}
//               label
//             >
//               {expenseBySource.map((_, i) => (
//                 <Cell key={i} fill={COLORS[i % COLORS.length]} />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </div>

//         <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
//           <h2 className="text-xl mb-2 text-purple-300">
//             Dòng tiền theo thời gian
//           </h2>
//           <LineChart width={400} height={250} data={cashflowOverTime}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="date" />
//             <YAxis />
//             <Tooltip />
//             <Legend />
//             <Line type="monotone" dataKey="income" stroke="#06b6d4" />
//             <Line type="monotone" dataKey="expense" stroke="#ef4444" />
//           </LineChart>
//         </div>
//       </div>

//       {/* Form thêm giao dịch */}
//       <div className="mb-6 bg-gray-800 p-4 rounded-lg shadow-lg">
//         <h2 className="text-xl mb-2 text-yellow-300">Thêm giao dịch</h2>
//         <div className="flex flex-wrap gap-2">
//           <input
//             type="text"
//             placeholder="Tên khoản"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="text-black px-2 py-1 rounded"
//           />
//           <input
//             type="number"
//             placeholder="Số tiền"
//             value={amount}
//             onChange={(e) => setAmount(Number(e.target.value))}
//             className="text-black px-2 py-1 rounded"
//           />
//           <select
//             value={type}
//             onChange={(e) => setType(e.target.value as any)}
//             className="text-black px-2 py-1 rounded"
//           >
//             <option value="Thu nhập">Thu nhập</option>
//             <option value="Chi tiêu">Chi tiêu</option>
//           </select>
//           <select
//             value={source}
//             onChange={(e) => setSource(e.target.value as any)}
//             className="text-black px-2 py-1 rounded"
//           >
//             <option value="Tài khoản">Tài khoản</option>
//             <option value="Tiền mặt">Tiền mặt</option>
//           </select>
//           <input
//             type="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             className="text-black px-2 py-1 rounded"
//           />
//           <button
//             onClick={addTransaction}
//             className="bg-green-500 px-3 py-1 rounded"
//           >
//             Thêm
//           </button>
//         </div>
//       </div>

//       {/* Danh sách giao dịch */}
//       <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
//         <h2 className="text-xl mb-2 text-pink-300">Danh sách giao dịch</h2>
//         <table className="w-full text-center border border-gray-700">
//           <thead>
//             <tr className="bg-gray-700">
//               <th className="border px-2">Tên</th>
//               <th className="border px-2">Loại</th>
//               <th className="border px-2">Nguồn</th>
//               <th className="border px-2">Số tiền</th>
//               <th className="border px-2">Ngày</th>
//               <th className="border px-2">Xóa</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredTransactions.map((t) => (
//               <tr key={t.id}>
//                 <td className="border px-2">{t.name}</td>
//                 <td className="border px-2">{t.type}</td>
//                 <td className="border px-2">{t.source}</td>
//                 <td
//                   className={`border px-2 ${t.type === "Thu nhập" ? "text-green-400" : "text-red-400"
//                     }`}
//                 >
//                   {t.amount.toLocaleString("vi-VN")} đ
//                 </td>
//                 <td className="border px-2">{t.date}</td>
//                 <td className="border px-2">
//                   <button
//                     onClick={() => deleteTransaction(t.id)}
//                     className="bg-red-500 px-2 py-1 rounded"
//                   >
//                     Xóa
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       {/* end */}

//     </div>
//   );
// }

// export default App;



// import { useState, useEffect } from "react";
// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   LineChart,
//   Line,
//   CartesianGrid,
//   XAxis,
//   YAxis,
//   Legend,
//   BarChart,
//   Bar,
// } from "recharts";
// import { saveAs } from "file-saver";
// import * as XLSX from "xlsx";
// import jsPDF from "jspdf";
// import "jspdf-autotable";

// type Transaction = {
//   id: number;
//   name: string;
//   amount: number;
//   type: "Thu nhập" | "Chi tiêu";
//   source: "Tài khoản" | "Tiền mặt";
//   date: string; // YYYY-MM-DD
// };

// const COLORS = ["#06b6d4", "#f97316", "#8b5cf6", "#ef4444"];

// function App() {
//   const [transactions, setTransactions] = useState<Transaction[]>([]);
//   const [name, setName] = useState("");
//   const [amount, setAmount] = useState<number>(0);
//   const [type, setType] = useState<"Thu nhập" | "Chi tiêu">("Thu nhập");
//   const [source, setSource] = useState<"Tài khoản" | "Tiền mặt">("Tài khoản");
//   const [date, setDate] = useState<string>(
//     new Date().toISOString().split("T")[0]
//   );

//   const [filterMonth, setFilterMonth] = useState<string>(
//     String(new Date().getMonth() + 1).padStart(2, "0")
//   );
//   const [filterYear, setFilterYear] = useState<string>(
//     String(new Date().getFullYear())
//   );

//   // Load từ LocalStorage
//   useEffect(() => {
//     const stored = localStorage.getItem("transactions");
//     if (stored) setTransactions(JSON.parse(stored));
//   }, []);

//   // Lưu vào LocalStorage
//   useEffect(() => {
//     localStorage.setItem("transactions", JSON.stringify(transactions));
//   }, [transactions]);

//   // Thêm giao dịch
//   const addTransaction = () => {
//     if (!name || amount <= 0) return;
//     const newTransaction: Transaction = {
//       id: Date.now(),
//       name,
//       amount,
//       type,
//       source,
//       date,
//     };
//     setTransactions([...transactions, newTransaction]);
//     setName("");
//     setAmount(0);
//   };

//   // Xóa giao dịch
//   const deleteTransaction = (id: number) => {
//     setTransactions(transactions.filter((t) => t.id !== id));
//   };

//   // Lọc theo tháng/năm
//   const filteredTransactions = transactions.filter((t) => {
//     const d = new Date(t.date);
//     const m = String(d.getMonth() + 1).padStart(2, "0");
//     const y = String(d.getFullYear());
//     return m === filterMonth && y === filterYear;
//   });

//   // Tính toán dữ liệu
//   const totalIncome = filteredTransactions
//     .filter((t) => t.type === "Thu nhập")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const totalExpense = filteredTransactions
//     .filter((t) => t.type === "Chi tiêu")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const incomeBySource = ["Tài khoản", "Tiền mặt"].map((s) => ({
//     name: s,
//     value: filteredTransactions
//       .filter((t) => t.type === "Thu nhập" && t.source === s)
//       .reduce((sum, t) => sum + t.amount, 0),
//   }));

//   const expenseBySource = ["Tài khoản", "Tiền mặt"].map((s) => ({
//     name: s,
//     value: filteredTransactions
//       .filter((t) => t.type === "Chi tiêu" && t.source === s)
//       .reduce((sum, t) => sum + t.amount, 0),
//   }));

//   const cashflowOverTime = filteredTransactions.map((t) => ({
//     date: t.date,
//     income: t.type === "Thu nhập" ? t.amount : 0,
//     expense: t.type === "Chi tiêu" ? t.amount : 0,
//   }));

//   // Xuất Excel
//   const exportExcel = () => {
//     const worksheet = XLSX.utils.json_to_sheet(filteredTransactions);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");
//     XLSX.writeFile(workbook, "transactions.xlsx");
//   };

//   // Xuất PDF
//   const exportPDF = () => {
//     const doc = new jsPDF();
//     doc.text("Báo cáo Thu Chi", 14, 16);
//     (doc as any).autoTable({
//       head: [["Tên", "Loại", "Nguồn", "Số tiền", "Ngày"]],
//       body: filteredTransactions.map((t) => [
//         t.name,
//         t.type,
//         t.source,
//         t.amount,
//         t.date,
//       ]),
//     });
//     doc.save("transactions.pdf");
//   };

//   return (
//     <div className="bg-gray-900 min-h-screen text-white p-6">
//       <h1 className="text-3xl font-bold mb-5 text-cyan-400">Quản lý thu chi</h1>

//       {/* Bộ lọc */}
//       <div className="flex gap-3 mb-4">
//         <select
//           value={filterMonth}
//           onChange={(e) => setFilterMonth(e.target.value)}
//           className="text-black px-2 py-1 rounded"
//         >
//           {Array.from({ length: 12 }, (_, i) => (
//             <option key={i + 1} value={String(i + 1).padStart(2, "0")}>
//               Tháng {i + 1}
//             </option>
//           ))}
//         </select>
//         <input
//           type="number"
//           value={filterYear}
//           onChange={(e) => setFilterYear(e.target.value)}
//           className="text-black px-2 py-1 rounded"
//         />
//         <button
//           onClick={exportExcel}
//           className="bg-green-600 px-3 py-1 rounded"
//         >
//           Xuất Excel
//         </button>
//         <button onClick={exportPDF} className="bg-red-600 px-3 py-1 rounded">
//           Xuất PDF
//         </button>
//       </div>

//       {/* Biểu đồ */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//         <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
//           <h2 className="text-xl mb-2 text-cyan-300">Tổng quan</h2>
//           <PieChart width={300} height={250}>
//             <Pie
//               data={[
//                 { name: "Thu nhập", value: totalIncome },
//                 { name: "Chi tiêu", value: totalExpense },
//               ]}
//               dataKey="value"
//               cx="50%"
//               cy="50%"
//               outerRadius={80}
//               label
//             >
//               <Cell fill="#06b6d4" />
//               <Cell fill="#ef4444" />
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </div>

//         <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
//           <h2 className="text-xl mb-2 text-green-300">Thu nhập theo nguồn</h2>
//           <PieChart width={300} height={250}>
//             <Pie
//               data={incomeBySource}
//               dataKey="value"
//               cx="50%"
//               cy="50%"
//               outerRadius={80}
//               label
//             >
//               {incomeBySource.map((_, i) => (
//                 <Cell key={i} fill={COLORS[i % COLORS.length]} />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </div>

//         <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
//           <h2 className="text-xl mb-2 text-orange-300">Chi tiêu theo nguồn</h2>
//           <PieChart width={300} height={250}>
//             <Pie
//               data={expenseBySource}
//               dataKey="value"
//               cx="50%"
//               cy="50%"
//               outerRadius={80}
//               label
//             >
//               {expenseBySource.map((_, i) => (
//                 <Cell key={i} fill={COLORS[i % COLORS.length]} />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </div>

//         <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
//           <h2 className="text-xl mb-2 text-purple-300">
//             Dòng tiền theo thời gian
//           </h2>
//           <LineChart width={400} height={250} data={cashflowOverTime}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="date" />
//             <YAxis />
//             <Tooltip />
//             <Legend />
//             <Line type="monotone" dataKey="income" stroke="#06b6d4" />
//             <Line type="monotone" dataKey="expense" stroke="#ef4444" />
//           </LineChart>
//         </div>
//       </div>

//       {/* Form thêm giao dịch */}
//       <div className="mb-6 bg-gray-800 p-4 rounded-lg shadow-lg">
//         <h2 className="text-xl mb-2 text-yellow-300">Thêm giao dịch</h2>
//         <div className="flex flex-wrap gap-2">
//           <input
//             type="text"
//             placeholder="Tên khoản"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="text-black px-2 py-1 rounded"
//           />
//           <input
//             type="number"
//             placeholder="Số tiền"
//             value={amount}
//             onChange={(e) => setAmount(Number(e.target.value))}
//             className="text-black px-2 py-1 rounded"
//           />
//           <select
//             value={type}
//             onChange={(e) => setType(e.target.value as any)}
//             className="text-black px-2 py-1 rounded"
//           >
//             <option value="Thu nhập">Thu nhập</option>
//             <option value="Chi tiêu">Chi tiêu</option>
//           </select>
//           <select
//             value={source}
//             onChange={(e) => setSource(e.target.value as any)}
//             className="text-black px-2 py-1 rounded"
//           >
//             <option value="Tài khoản">Tài khoản</option>
//             <option value="Tiền mặt">Tiền mặt</option>
//           </select>
//           <input
//             type="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             className="text-black px-2 py-1 rounded"
//           />
//           <button
//             onClick={addTransaction}
//             className="bg-green-500 px-3 py-1 rounded"
//           >
//             Thêm
//           </button>
//         </div>
//       </div>

//       {/* Danh sách giao dịch */}
//       <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
//         <h2 className="text-xl mb-2 text-pink-300">Danh sách giao dịch</h2>
//         <table className="w-full text-center border border-gray-700">
//           <thead>
//             <tr className="bg-gray-700">
//               <th className="border px-2">Tên</th>
//               <th className="border px-2">Loại</th>
//               <th className="border px-2">Nguồn</th>
//               <th className="border px-2">Số tiền</th>
//               <th className="border px-2">Ngày</th>
//               <th className="border px-2">Xóa</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredTransactions.map((t) => (
//               <tr key={t.id}>
//                 <td className="border px-2">{t.name}</td>
//                 <td className="border px-2">{t.type}</td>
//                 <td className="border px-2">{t.source}</td>
//                 <td
//                   className={`border px-2 ${
//                     t.type === "Thu nhập" ? "text-green-400" : "text-red-400"
//                   }`}
//                 >
//                   {t.amount.toLocaleString("vi-VN")} đ
//                 </td>
//                 <td className="border px-2">{t.date}</td>
//                 <td className="border px-2">
//                   <button
//                     onClick={() => deleteTransaction(t.id)}
//                     className="bg-red-500 px-2 py-1 rounded"
//                   >
//                     Xóa
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default App;



// import { useEffect, useState } from "react";
// import { Doughnut, Bar, Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   ArcElement,
//   Tooltip,
//   Legend,
//   Title,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   PointElement,
//   LineElement,
// } from "chart.js";
// import * as XLSX from "xlsx";
// import jsPDF from "jspdf";

// ChartJS.register(
//   ArcElement,
//   Tooltip,
//   Legend,
//   Title,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   PointElement,
//   LineElement
// );

// type Transaction = {
//   id: number;
//   name: string;
//   amount: number;
//   type: "Thu nhập" | "Chi tiêu";
//   source: "Tài khoản" | "Tiền mặt";
//   date: string; // lưu YYYY-MM-DD
// };

// const STORAGE_KEY = "transactions_v3";

// function App() {
//   // Load từ LocalStorage
//   const [transactions, setTransactions] = useState<Transaction[]>(() => {
//     try {
//       const raw = localStorage.getItem(STORAGE_KEY);
//       return raw ? (JSON.parse(raw) as Transaction[]) : [];
//     } catch {
//       return [];
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
//   }, [transactions]);

//   // Inputs
//   const [name, setName] = useState("");
//   const [amount, setAmount] = useState<number>(0);
//   const [type, setType] = useState<"Thu nhập" | "Chi tiêu">("Thu nhập");
//   const [source, setSource] = useState<"Tài khoản" | "Tiền mặt">("Tài khoản");
//   const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));

//   // Bộ lọc tháng/năm
//   const [filterMonth, setFilterMonth] = useState<number>(
//     new Date().getMonth() + 1
//   );
//   const [filterYear, setFilterYear] = useState<number>(
//     new Date().getFullYear()
//   );

//   // Thêm giao dịch
//   const addTransaction = () => {
//     if (!name || amount <= 0) return;
//     const newTransaction: Transaction = {
//       id: Date.now(),
//       name,
//       amount,
//       type,
//       source,
//       date,
//     };
//     setTransactions([...transactions, newTransaction]);
//     setName("");
//     setAmount(0);
//   };

//   // Xóa giao dịch
//   const deleteTransaction = (id: number) => {
//     setTransactions(transactions.filter((t) => t.id !== id));
//   };

//   // Lọc theo tháng/năm
//   const filteredTransactions = transactions.filter((t) => {
//     const d = new Date(t.date);
//     return (
//       d.getMonth() + 1 === filterMonth &&
//       d.getFullYear() === filterYear
//     );
//   });

//   // Tính toán
//   const sum = (arr: Transaction[]) => arr.reduce((s, t) => s + t.amount, 0);

//   const totalIncome = sum(filteredTransactions.filter((t) => t.type === "Thu nhập"));
//   const totalExpense = sum(filteredTransactions.filter((t) => t.type === "Chi tiêu"));

//   const incomeAccount = sum(filteredTransactions.filter((t) => t.type === "Thu nhập" && t.source === "Tài khoản"));
//   const incomeCash = sum(filteredTransactions.filter((t) => t.type === "Thu nhập" && t.source === "Tiền mặt"));

//   const expenseAccount = sum(filteredTransactions.filter((t) => t.type === "Chi tiêu" && t.source === "Tài khoản"));
//   const expenseCash = sum(filteredTransactions.filter((t) => t.type === "Chi tiêu" && t.source === "Tiền mặt"));

//   // Biểu đồ doughnut
//   const chartOverview = {
//     labels: ["Thu nhập", "Chi tiêu"],
//     datasets: [
//       { data: [totalIncome, totalExpense], backgroundColor: ["#36A2EB", "#FF6384"] },
//     ],
//   };

//   const chartIncome = {
//     labels: ["Tài khoản", "Tiền mặt"],
//     datasets: [
//       { data: [incomeAccount, incomeCash], backgroundColor: ["#4BC0C0", "#FFCD56"] },
//     ],
//   };

//   const chartExpense = {
//     labels: ["Tài khoản", "Tiền mặt"],
//     datasets: [
//       { data: [expenseAccount, expenseCash], backgroundColor: ["#9966FF", "#FF9F40"] },
//     ],
//   };

//   const chartDetail = {
//     labels: ["Thu nhập - TK", "Thu nhập - TM", "Chi tiêu - TK", "Chi tiêu - TM"],
//     datasets: [
//       {
//         data: [incomeAccount, incomeCash, expenseAccount, expenseCash],
//         backgroundColor: ["#22c55e", "#3b82f6", "#ef4444", "#eab308"],
//       },
//     ],
//   };

//   // Biểu đồ dòng tiền theo ngày (bar + line)
//   const daysInMonth = new Date(filterYear, filterMonth, 0).getDate();
//   const labels = Array.from({ length: daysInMonth }, (_, i) => (i + 1).toString());

//   const dailyIncome = labels.map((day) =>
//     sum(
//       filteredTransactions.filter(
//         (t) => new Date(t.date).getDate() === Number(day) && t.type === "Thu nhập"
//       )
//     )
//   );

//   const dailyExpense = labels.map((day) =>
//     sum(
//       filteredTransactions.filter(
//         (t) => new Date(t.date).getDate() === Number(day) && t.type === "Chi tiêu"
//       )
//     )
//   );

//   const chartFlow = {
//     labels,
//     datasets: [
//       { label: "Thu nhập", data: dailyIncome, backgroundColor: "#36A2EB", borderColor: "#36A2EB", type: "line" as const },
//       { label: "Chi tiêu", data: dailyExpense, backgroundColor: "#FF6384", borderColor: "#FF6384" },
//     ],
//   };

//   // Xuất Excel
//   const exportExcel = () => {
//     const ws = XLSX.utils.json_to_sheet(filteredTransactions);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Transactions");
//     XLSX.writeFile(wb, `report_${filterMonth}_${filterYear}.xlsx`);
//   };

//   // Xuất PDF
//   const exportPDF = () => {
//     const doc = new jsPDF();
//     doc.text("Báo cáo Thu Chi", 10, 10);
//     filteredTransactions.forEach((t, i) => {
//       doc.text(
//         `${t.date} - ${t.name} - ${t.type} - ${t.source} - ${t.amount.toLocaleString()}₫`,
//         10,
//         20 + i * 10
//       );
//     });
//     doc.save(`report_${filterMonth}_${filterYear}.pdf`);
//   };

//   return (
//     <div className="bg-gray-900 min-h-screen text-white p-6">
//       <h1 className="text-3xl font-bold mb-6 text-center">Quản lý Thu Chi - Red</h1>

//       {/* Form thêm */}
//       <div className="flex flex-wrap gap-2 mb-6 justify-center">
//         <input
//           type="text"
//           placeholder="Nội dung"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="text-black px-2 py-1 rounded"
//         />
//         <input
//           type="number"
//           placeholder="Số tiền"
//           value={amount}
//           onChange={(e) => setAmount(Number(e.target.value))}
//           className="text-black px-2 py-1 rounded"
//         />
//         <input
//           type="date"
//           value={date}
//           onChange={(e) => setDate(e.target.value)}
//           className="text-black px-2 py-1 rounded"
//         />
//         <select value={type} onChange={(e) => setType(e.target.value as any)} className="text-black px-2 py-1 rounded">
//           <option>Thu nhập</option>
//           <option>Chi tiêu</option>
//         </select>
//         <select value={source} onChange={(e) => setSource(e.target.value as any)} className="text-black px-2 py-1 rounded">
//           <option>Tài khoản</option>
//           <option>Tiền mặt</option>
//         </select>
//         <button onClick={addTransaction} className="bg-green-500 px-3 py-1 rounded">Thêm</button>
//       </div>

//       {/* Bộ lọc */}
//       <div className="flex gap-2 mb-6 justify-center">
//         <select value={filterMonth} onChange={(e) => setFilterMonth(Number(e.target.value))} className="text-black px-2 py-1 rounded">
//           {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
//             <option key={m} value={m}>{m}</option>
//           ))}
//         </select>
//         <select value={filterYear} onChange={(e) => setFilterYear(Number(e.target.value))} className="text-black px-2 py-1 rounded">
//           {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i).map((y) => (
//             <option key={y} value={y}>{y}</option>
//           ))}
//         </select>
//         <button onClick={exportExcel} className="bg-blue-500 px-3 py-1 rounded">Excel</button>
//         <button onClick={exportPDF} className="bg-red-500 px-3 py-1 rounded">PDF</button>
//       </div>

//       {/* Grid 4 biểu đồ */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="bg-gray-800 p-4 rounded shadow"><h2 className="text-lg mb-2">Tổng quan</h2><Doughnut data={chartOverview} /></div>
//         <div className="bg-gray-800 p-4 rounded shadow"><h2 className="text-lg mb-2">Thu nhập theo nguồn</h2><Doughnut data={chartIncome} /></div>
//         <div className="bg-gray-800 p-4 rounded shadow"><h2 className="text-lg mb-2">Chi tiêu theo nguồn</h2><Doughnut data={chartExpense} /></div>
//         <div className="bg-gray-800 p-4 rounded shadow"><h2 className="text-lg mb-2">Chi tiết tổng hợp</h2><Doughnut data={chartDetail} /></div>
//       </div>

//       {/* Biểu đồ dòng tiền */}
//       <div className="bg-gray-800 p-4 rounded shadow mt-6">
//         <h2 className="text-lg mb-2">Dòng tiền theo ngày</h2>
//         <Bar data={chartFlow} />
//       </div>

//       {/* Danh sách giao dịch */}
//       <table className="mt-8 w-full text-center border">
//         <thead>
//           <tr>
//             <th className="border px-2">Ngày</th>
//             <th className="border px-2">Nội dung</th>
//             <th className="border px-2">Loại</th>
//             <th className="border px-2">Nguồn</th>
//             <th className="border px-2">Số tiền</th>
//             <th className="border px-2">Xóa</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filteredTransactions.map((t) => (
//             <tr key={t.id}>
//               <td className="border px-2">{t.date}</td>
//               <td className="border px-2">{t.name}</td>
//               <td className="border px-2">{t.type}</td>
//               <td className="border px-2">{t.source}</td>
//               <td className={`border px-2 ${t.type === "Thu nhập" ? "text-green-400" : "text-red-400"}`}>
//                 {t.amount.toLocaleString()}₫
//               </td>
//               <td className="border px-2">
//                 <button onClick={() => deleteTransaction(t.id)} className="bg-red-500 px-2 py-1 rounded">Xóa</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default App;




// import { useEffect, useState } from "react";
// import { Doughnut } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   ArcElement,
//   Tooltip,
//   Legend,
//   Title,
// } from "chart.js";

// ChartJS.register(ArcElement, Tooltip, Legend, Title);

// type Transaction = {
//   id: number;
//   name: string;
//   amount: number;
//   type: "Thu nhập" | "Chi tiêu";
//   source: "Tài khoản" | "Tiền mặt";
// };

// const STORAGE_KEY = "transactions_v2";

// function App() {
//   // Load từ LocalStorage
//   const [transactions, setTransactions] = useState<Transaction[]>(() => {
//     try {
//       const raw = localStorage.getItem(STORAGE_KEY);
//       return raw ? (JSON.parse(raw) as Transaction[]) : [];
//     } catch {
//       return [];
//     }
//   });

//   // Lưu vào LocalStorage
//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
//   }, [transactions]);

//   // Inputs
//   const [name, setName] = useState("");
//   const [amount, setAmount] = useState<number>(0);
//   const [type, setType] = useState<"Thu nhập" | "Chi tiêu">("Thu nhập");
//   const [source, setSource] = useState<"Tài khoản" | "Tiền mặt">("Tài khoản");

//   // Thêm giao dịch
//   const addTransaction = () => {
//     if (!name || amount <= 0) return;
//     const newTransaction: Transaction = {
//       id: Date.now(),
//       name,
//       amount,
//       type,
//       source,
//     };
//     setTransactions([...transactions, newTransaction]);
//     setName("");
//     setAmount(0);
//   };

//   // Xóa giao dịch
//   const deleteTransaction = (id: number) => {
//     setTransactions(transactions.filter((t) => t.id !== id));
//   };

//   // Tính toán
//   const totalIncome = transactions
//     .filter((t) => t.type === "Thu nhập")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const totalExpense = transactions
//     .filter((t) => t.type === "Chi tiêu")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const incomeAccount = transactions
//     .filter((t) => t.type === "Thu nhập" && t.source === "Tài khoản")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const incomeCash = transactions
//     .filter((t) => t.type === "Thu nhập" && t.source === "Tiền mặt")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const expenseAccount = transactions
//     .filter((t) => t.type === "Chi tiêu" && t.source === "Tài khoản")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const expenseCash = transactions
//     .filter((t) => t.type === "Chi tiêu" && t.source === "Tiền mặt")
//     .reduce((sum, t) => sum + t.amount, 0);

//   // Biểu đồ
//   const chartOverview = {
//     labels: ["Thu nhập", "Chi tiêu"],
//     datasets: [
//       {
//         data: [totalIncome, totalExpense],
//         backgroundColor: ["#36A2EB", "#FF6384"],
//       },
//     ],
//   };

//   const chartIncome = {
//     labels: ["Tài khoản", "Tiền mặt"],
//     datasets: [
//       {
//         data: [incomeAccount, incomeCash],
//         backgroundColor: ["#4BC0C0", "#FFCD56"],
//       },
//     ],
//   };

//   const chartExpense = {
//     labels: ["Tài khoản", "Tiền mặt"],
//     datasets: [
//       {
//         data: [expenseAccount, expenseCash],
//         backgroundColor: ["#9966FF", "#FF9F40"],
//       },
//     ],
//   };

//   const chartDetail = {
//     labels: [
//       "Thu nhập - Tài khoản",
//       "Thu nhập - Tiền mặt",
//       "Chi tiêu - Tài khoản",
//       "Chi tiêu - Tiền mặt",
//     ],
//     datasets: [
//       {
//         data: [incomeAccount, incomeCash, expenseAccount, expenseCash],
//         backgroundColor: ["#22c55e", "#3b82f6", "#ef4444", "#eab308"],
//       },
//     ],
//   };

//   return (
//     <div className="bg-gray-900 min-h-screen text-white p-6">
//       <h1 className="text-3xl font-bold mb-6 text-center">
//         Quản lý Thu Chi - Red
//       </h1>

//       {/* Form thêm */}
//       <div className="flex flex-wrap gap-2 mb-6 justify-center">
//         <input
//           type="text"
//           placeholder="Nội dung"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="text-black px-2 py-1 rounded"
//         />
//         <input
//           type="number"
//           placeholder="Số tiền"
//           value={amount}
//           onChange={(e) => setAmount(Number(e.target.value))}
//           className="text-black px-2 py-1 rounded"
//         />
//         <select
//           value={type}
//           onChange={(e) => setType(e.target.value as any)}
//           className="text-black px-2 py-1 rounded"
//         >
//           <option>Thu nhập</option>
//           <option>Chi tiêu</option>
//         </select>
//         <select
//           value={source}
//           onChange={(e) => setSource(e.target.value as any)}
//           className="text-black px-2 py-1 rounded"
//         >
//           <option>Tài khoản</option>
//           <option>Tiền mặt</option>
//         </select>
//         <button
//           onClick={addTransaction}
//           className="bg-green-500 px-3 py-1 rounded"
//         >
//           Thêm
//         </button>
//       </div>

//       {/* Grid 4 biểu đồ */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="bg-gray-800 p-4 rounded shadow">
//           <h2 className="text-lg mb-2">Tổng quan</h2>
//           <Doughnut data={chartOverview} />
//         </div>
//         <div className="bg-gray-800 p-4 rounded shadow">
//           <h2 className="text-lg mb-2">Thu nhập theo nguồn</h2>
//           <Doughnut data={chartIncome} />
//         </div>
//         <div className="bg-gray-800 p-4 rounded shadow">
//           <h2 className="text-lg mb-2">Chi tiêu theo nguồn</h2>
//           <Doughnut data={chartExpense} />
//         </div>
//         <div className="bg-gray-800 p-4 rounded shadow">
//           <h2 className="text-lg mb-2">Chi tiết tổng hợp</h2>
//           <Doughnut data={chartDetail} />
//         </div>
//       </div>

//       {/* Danh sách giao dịch */}
//       <table className="mt-8 w-full text-center border">
//         <thead>
//           <tr>
//             <th className="border px-2">Nội dung</th>
//             <th className="border px-2">Loại</th>
//             <th className="border px-2">Nguồn</th>
//             <th className="border px-2">Số tiền</th>
//             <th className="border px-2">Xóa</th>
//           </tr>
//         </thead>
//         <tbody>
//           {transactions.map((t) => (
//             <tr key={t.id}>
//               <td className="border px-2">{t.name}</td>
//               <td className="border px-2">{t.type}</td>
//               <td className="border px-2">{t.source}</td>
//               <td
//                 className={`border px-2 ${
//                   t.type === "Thu nhập" ? "text-green-400" : "text-red-400"
//                 }`}
//               >
//                 {t.amount.toLocaleString()}₫
//               </td>
//               <td className="border px-2">
//                 <button
//                   onClick={() => deleteTransaction(t.id)}
//                   className="bg-red-500 px-2 py-1 rounded"
//                 >
//                   Xóa
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default App;



// import { useEffect, useState } from "react";
// import { Doughnut } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   ArcElement,
//   Tooltip,
//   Legend,
//   Title,
// } from "chart.js";

// ChartJS.register(ArcElement, Tooltip, Legend, Title);

// type Transaction = {
//   id: number;
//   name: string;
//   amount: number;
//   type: "Thu nhập" | "Chi tiêu";
//   source: "Tài khoản" | "Tiền mặt";
// };

// const STORAGE_KEY = "transactions_v1";

// function App() {
//   // ⬇️ Load từ LocalStorage khi khởi động
//   const [transactions, setTransactions] = useState<Transaction[]>(() => {
//     try {
//       const raw = localStorage.getItem(STORAGE_KEY);
//       return raw ? (JSON.parse(raw) as Transaction[]) : [];
//     } catch {
//       return [];
//     }
//   });

//   // ⬇️ Lưu mỗi khi transactions thay đổi
//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
//   }, [transactions]);

//   // Form inputs
//   const [name, setName] = useState("");
//   const [amount, setAmount] = useState<number>(0);
//   const [type, setType] = useState<"Thu nhập" | "Chi tiêu">("Thu nhập");
//   const [source, setSource] = useState<"Tài khoản" | "Tiền mặt">("Tài khoản");

//   // Thêm giao dịch
//   const addTransaction = () => {
//     if (!name || amount <= 0) return;
//     const newTransaction: Transaction = {
//       id: Date.now(),
//       name,
//       amount,
//       type,
//       source,
//     };
//     setTransactions([...transactions, newTransaction]);
//     setName("");
//     setAmount(0);
//   };

//   // Xoá giao dịch
//   const deleteTransaction = (id: number) => {
//     setTransactions(transactions.filter((t) => t.id !== id));
//   };

//   // Tính tổng cho biểu đồ
//   const incomeBank = transactions
//     .filter((t) => t.type === "Thu nhập" && t.source === "Tài khoản")
//     .reduce((sum, t) => sum + t.amount, 0);
//   const incomeCash = transactions
//     .filter((t) => t.type === "Thu nhập" && t.source === "Tiền mặt")
//     .reduce((sum, t) => sum + t.amount, 0);
//   const expenseBank = transactions
//     .filter((t) => t.type === "Chi tiêu" && t.source === "Tài khoản")
//     .reduce((sum, t) => sum + t.amount, 0);
//   const expenseCash = transactions
//     .filter((t) => t.type === "Chi tiêu" && t.source === "Tiền mặt")
//     .reduce((sum, t) => sum + t.amount, 0);

//   // Data cho biểu đồ
//   const chartData = {
//     labels: [
//       "Thu nhập - Tài khoản",
//       "Thu nhập - Tiền mặt",
//       "Chi tiêu - Tài khoản",
//       "Chi tiêu - Tiền mặt",
//     ],
//     datasets: [
//       {
//         label: "Số tiền",
//         data: [incomeBank, incomeCash, expenseBank, expenseCash],
//         backgroundColor: ["#4ade80", "#22d3ee", "#f87171", "#facc15"],
//       },
//     ],
//   };

//   return (
//     <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
//       <h1>Quản lý Thu Chi - Red</h1>

//       {/* Form thêm giao dịch */}
//       <div style={{ marginBottom: "20px" }}>
//         <input
//           placeholder="Nội dung"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           style={{ marginRight: "5px" }}
//         />
//         <input
//           type="number"
//           placeholder="Số tiền"
//           value={amount}
//           onChange={(e) => setAmount(Number(e.target.value))}
//           style={{ marginRight: "5px" }}
//         />
//         <select value={type} onChange={(e) => setType(e.target.value as any)}>
//           <option>Thu nhập</option>
//           <option>Chi tiêu</option>
//         </select>
//         <select
//           value={source}
//           onChange={(e) => setSource(e.target.value as any)}
//           style={{ marginLeft: "5px" }}
//         >
//           <option>Tài khoản</option>
//           <option>Tiền mặt</option>
//         </select>
//         <button onClick={addTransaction} style={{ marginLeft: "5px" }}>
//           Thêm
//         </button>
//       </div>

//       {/* Danh sách giao dịch */}
//       <ul>
//         {transactions.map((t) => (
//           <li key={t.id}>
//             {t.name} - {t.amount}₫ ({t.type}, {t.source}){" "}
//             <button onClick={() => deleteTransaction(t.id)}>Xoá</button>
//           </li>
//         ))}
//       </ul>

//       {/* Biểu đồ */}
//       <div style={{ width: "400px", margin: "20px auto" }}>
//         <Doughnut data={chartData} />
//       </div>
//     </div>
//   );
// }

// export default App;

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
