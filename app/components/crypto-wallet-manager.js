"use client"
import { useState } from "react"

export default function CryptoWalletManager() {
  const [walletAddress, setWalletAddress] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!walletAddress.trim()) {
      setMessage("Please enter a wallet address")
      setMessageType("error")
      return
    }

    setLoading(true)
    setMessage("")
    // https://data-backend-rho.vercel.app/save-address

    try {
      const response = await fetch("http://localhost:5000/save-address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          walletAddress: walletAddress,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to save wallet address")
      }

      const data = await response.json()
      setMessage("Wallet address saved successfully!")
      setMessageType("success")
      setWalletAddress("")
    } catch (error) {
      setMessage(error.message || "Error saving wallet address")
      setMessageType("error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-8 shadow-2xl">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Crypto Wallet Manager</h2>
            <p className="text-slate-400">Enter your crypto wallet address to save it to our database</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label className="block text-sm font-medium text-slate-200">Wallet Address</label>
              <input
                type="text"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                placeholder="0x742d35Cc6634C0532925a3b844Bc9e7595f42e9e"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Saving...
                </>
              ) : (
                "Save Wallet Address"
              )}
            </button>
          </form>

          {message && (
            <div
              className={`mt-6 p-4 rounded-lg border ${
                messageType === "success"
                  ? "bg-green-900/30 border-green-700 text-green-200"
                  : "bg-red-900/30 border-red-700 text-red-200"
              }`}
            >
              {message}
            </div>
          )}
        </div>

        <div className="mt-8 bg-slate-800/50 rounded-lg border border-slate-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-3">Security Note</h3>
          <p className="text-slate-400 text-sm">
            Your wallet address is sent securely to our server. Make sure you're on a secure connection before
            submitting.
          </p>
        </div>
      </div>
    </div>
  )
}
