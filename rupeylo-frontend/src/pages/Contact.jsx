import React from "react";

export default function Contact(){
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-semibold mb-4">Contact Us</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded shadow">
          <h3 className="font-semibold">RUPEYLO.COM</h3>
          <p className="text-sm text-gray-600 mt-2">Powered by Sun Log Credits Pvt. Ltd.</p>
          <p className="text-sm text-gray-600 mt-2">Registered Office: 247, Office No-3/3, A.B.S. Tower, 3rd Floor, Mundka, West Delhi, New Delhi – 110041</p>
          <div className="mt-4">
            <p className="text-sm">support@rupeylo.com</p>
            <p className="text-sm">info@rupeylo.com</p>
            <p className="text-sm mt-2">+91 — , +91 —</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="font-semibold">Send a message</h3>
          <form onSubmit={(e)=>{e.preventDefault(); alert('UI only — connect API to submit');}}>
            <input className="w-full p-3 mt-3 border rounded" placeholder="Full name" required />
            <input className="w-full p-3 mt-3 border rounded" placeholder="Email" required />
            <textarea className="w-full p-3 mt-3 border rounded" rows="5" placeholder="Message" required />
            <button className="mt-4 px-4 py-2 bg-rupeylo text-white rounded">Send</button>
          </form>
        </div>
      </div>
    </div>
  );
}
