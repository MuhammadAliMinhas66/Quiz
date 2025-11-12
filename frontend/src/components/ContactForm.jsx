import { useState } from "react";

export default function ContactForm() {
  const [formKaData, setFormKaData] = useState({ naam: "", email: "" });
  const [ghaltiyan, setGhaltiyan] = useState({});
  const [bhejaJaRahaHai, setBhejaJaRahaHai] = useState(false);
  const [kamyabi, setKamyabi] = useState(false);

  const inputBadlaHai = (e) => {
    const { name, value } = e.target;
    setFormKaData((pehla) => ({ ...pehla, [name]: value }));

    if (ghaltiyan[name]) {
      setGhaltiyan((pehli) => {
        const nayeGhaltiyan = { ...pehli };
        delete nayeGhaltiyan[name];
        return nayeGhaltiyan;
      });
    }

    // message gayab ho jata ha jab bnda type krney lagta ha hahaha xd
    if (kamyabi) {
      setKamyabi(false);
    }
  };

  const formSubmitKaro = async (e) => {
    e.preventDefault();

    // reset states yha pr hn
    setBhejaJaRahaHai(true);
    setGhaltiyan({});
    setKamyabi(false);

    try {
      const jawab = await fetch("http://localhost:5000/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formKaData),
      });

      const miliHuiData = await jawab.json();

      if (jawab.status === 409) {
        setGhaltiyan({ [miliHuiData.field]: `[409] ${miliHuiData.message}` });
      } else if (jawab.status === 422) {
        setGhaltiyan({ [miliHuiData.field]: `[422] ${miliHuiData.message}` });
      } else if (jawab.status === 201) {
        setFormKaData({ naam: "", email: "" });
        setKamyabi(true);
      } else {
        setGhaltiyan({
          aam: `[${jawab.status}] Kuch galat ho gaya, dobara try karo`,
        });
      }
    } catch (masla) {
      setGhaltiyan({ aam: "Server se connect nahi ho raha" });
    } finally {
      setBhejaJaRahaHai(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Contact Form
        </h2>

        {kamyabi && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            ✓ <strong>[201]</strong> Contact successfully Ban gya ha jani
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label
              htmlFor="naam"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Name <span className="text-red-500">*</span>
            </label>
            <input
              id="naam"
              type="text"
              name="naam"
              value={formKaData.naam}
              onChange={inputBadlaHai}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                ghaltiyan.naam ? "border-red-500 bg-red-50" : "border-gray-300"
              }`}
              placeholder="Enter your name"
            />
            {ghaltiyan.naam && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <span></span> {ghaltiyan.naam}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formKaData.email}
              onChange={inputBadlaHai}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                ghaltiyan.email ? "border-red-500 bg-red-50" : "border-gray-300"
              }`}
              placeholder="example@email.com"
            />
            {ghaltiyan.email && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <span></span> {ghaltiyan.email}
              </p>
            )}
          </div>

          {ghaltiyan.aam && (
            <div className="p-3 bg-red-50 border border-red-300 text-red-700 rounded text-sm">
              {ghaltiyan.aam}
            </div>
          )}

          <button
            onClick={formSubmitKaro}
            disabled={bhejaJaRahaHai}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            {bhejaJaRahaHai ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Submitting kr rha hu wait kr...
              </span>
            ) : (
              "Submit"
            )}
          </button>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Test Cases:
          </h3>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>✓ 201: Valid unique contact</li>
            <li>✓ 409: Duplicate email error</li>
            <li>✓ 422: Empty/invalid fields</li>
            <li>✓ Inline errors (no alerts)</li>
            <li>✓ Form resets on success</li>
            <li>✓ Button disabled while posting</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
