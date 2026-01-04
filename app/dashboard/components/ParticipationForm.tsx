"use client";

import { useState, useEffect } from "react";
import { useWallet } from "@/hooks/useWallet";
import { Loader2, ShieldCheck, CheckCircle2, Copy, AlertTriangle } from "lucide-react";
import { GOOGLE_SCRIPT_URL } from "@/lib/utils";

const TREASURY_WALLET = "0x7A085FC48397bC0020F9e3979F2061B53F87eC1c"; 

interface ParticipationFormProps {
  price: number;
  minBuy?: number;
  maxBuy?: number;
  onSuccess?: () => void;
}

export default function ParticipationForm({ price, minBuy = 10, maxBuy = 100, onSuccess }: ParticipationFormProps) {
  const { isConnected, address, connectWallet, signMessage } = useWallet();
  const [amount, setAmount] = useState<string>("");
  const [txHash, setTxHash] = useState<string>("");
  const [manualWallet, setManualWallet] = useState<string>("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [step, setStep] = useState<"form" | "success">("form");

  // Use connected address if available, otherwise manual input
  useEffect(() => {
    if (isConnected && address) {
      setManualWallet(address);
    }
  }, [isConnected, address]);

  // Calculate tokens based on input amount (USD)
  const tokenAmount = amount ? (parseFloat(amount) / price).toLocaleString('en-US', { maximumFractionDigits: 2 }) : "0";

  const handleSubmit = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      setStatus("Please enter a valid amount.");
      return;
    }
    if (parseFloat(amount) < minBuy) {
        setStatus(`Minimum purchase is $${minBuy}.`);
        return;
    }
    if (parseFloat(amount) > maxBuy) {
        setStatus(`Maximum purchase is $${maxBuy}.`);
        return;
    }
    if (!manualWallet) {
      setStatus("Please enter your wallet address.");
      return;
    }
    if (!txHash) {
        setStatus("Please enter the transaction hash.");
        return;
    }
    if (!consent) {
      setStatus("You must agree to the terms to proceed.");
      return;
    }
    // Check if wallet matches connected wallet if connected (optional but good practice based on user request)
    // The user said "So only your polygon address, not other to receive B21 on the network will lose token"
    // This implies we should warn them heavily.

    setLoading(true);
    setStatus("Waiting for wallet signature...");

    try {
        let signature = "Manual Consent";
        
        // Try to sign if wallet is connected
        if (isConnected) {
            try {
                const message = `I confirm that I am participating in Block21 voluntarily.
Timestamp: ${new Date().toISOString()}
Wallet: ${manualWallet}
Amount: ${amount} USDT
TxHash: ${txHash}`;
                signature = await signMessage(message);
            } catch (signError: any) {
                setLoading(false);
                setStatus("Signature rejected. Please sign to proceed.");
                return;
            }
        } else {
             // If not connected, we might want to enforce connection or allow manual (user requested wallet consent so enforcing connection is better)
             // But existing code allowed manual wallet. The user prompt says "take consent using their wallet".
             // So I should probably try to connect if not connected.
             try {
                await connectWallet();
                // After connecting, we need to sign. But connectWallet is async and might not update state immediately in this closure.
                // However, useWallet handles state.
                // Let's assume for now we require connection for signature.
                setStatus("Please connect wallet to sign consent.");
                setLoading(false);
                return;
             } catch (e) {
                 setLoading(false);
                 return;
             }
        }

      setStatus("Submitting registration...");

      // Send data to Google Sheet
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // specific for Google Apps Script
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          wallet: manualWallet,
          usdtAmount: amount,
          tokenAmount: tokenAmount,
          txHash: txHash,
          consent: true,
          signature: signature,
          timestamp: new Date().toISOString()
        }),
      });

      // Since 'no-cors' returns opaque response, we assume success if no error thrown
      setStep("success");
      setStatus("Registration submitted successfully!");
      if (onSuccess) onSuccess();
      
    } catch (err: any) {
      console.error(err);
      setStatus("Failed: " + (err.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Address copied to clipboard!");
  };

  if (step === "success") {
    return (
      <div className="glass-card p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-4">Registration Received</h3>
        
        <div className="glass-panel p-6 mb-8 text-left">
          <p className="text-gray-400 text-sm mb-2">Details Recorded:</p>
          <div className="space-y-2 text-sm text-gray-300">
             <div className="flex justify-between">
                 <span>Amount:</span>
                 <span className="text-white font-mono">{amount} USDT</span>
             </div>
             <div className="flex justify-between">
                 <span>Transaction Hash:</span>
                 <span className="text-white font-mono">{txHash.slice(0, 6)}...{txHash.slice(-4)}</span>
             </div>
             <div className="flex justify-between">
                 <span>Wallet:</span>
                 <span className="text-white font-mono">{manualWallet.slice(0, 6)}...{manualWallet.slice(-4)}</span>
             </div>
          </div>
        </div>

        <p className="text-gray-400 text-sm mb-8">
          We have received your details. Once the transaction is verified on the blockchain, your B21 tokens will be sent to your wallet ({manualWallet.slice(0, 6)}...{manualWallet.slice(-4)}).
        </p>

        <button 
          onClick={() => {
            setStep("form");
            setAmount("");
            setTxHash("");
            setConsent(false);
            setStatus(null);
          }}
          className="text-gold hover:text-white font-medium transition-colors"
        >
          Submit another registration
        </button>
      </div>
    );
  }

  return (
    <div className="glass-card p-8 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 relative z-10 text-white">
            Initial Investor Registration
        </h3>
        
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 mb-6 backdrop-blur-sm">
            <h4 className="text-yellow-400 font-bold text-sm mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Important Instructions
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-xs text-gray-300">
                <li>Send <strong>USDT only</strong> via the <strong>Polygon Network</strong>.</li>
                <li>The liquidity address is from where all liquidity will be placed manually.</li>
                <li>Use only your <strong>personal Polygon wallet address</strong> to receive B21. <br/>Do not use an exchange address or you will lose your tokens.</li>
                <li>Maximum allocation is <strong>$100 USDT</strong> per wallet.</li>
                <li>Copy the <strong>Transaction Hash</strong> after sending and fill this form.</li>
            </ul>
        </div>

        <div className="mb-8">
            <label className="text-sm text-gray-400 mb-2 block">Liquidity Address (Polygon)</label>
            <div className="glass-panel p-4 flex items-center justify-between gap-4">
                <code className="text-xs sm:text-sm text-gold break-all font-mono">{TREASURY_WALLET}</code>
                <button onClick={() => copyToClipboard(TREASURY_WALLET)} className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0">
                    <Copy className="w-4 h-4 text-gray-400 hover:text-white" />
                </button>
            </div>
        </div>

        <div className="space-y-6">
            
            {/* Wallet Input */}
            <div>
                <label className="text-sm text-gray-400 mb-2 block">Your Wallet Address (Receiver)</label>
                <div className="relative">
                    <input 
                        type="text" 
                        value={manualWallet}
                        onChange={(e) => setManualWallet(e.target.value)}
                        placeholder="0x..."
                        className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white text-sm focus:border-gold focus:ring-1 focus:ring-gold transition-all outline-none font-mono backdrop-blur-sm"
                    />
                    {!isConnected && (
                        <button 
                            onClick={connectWallet}
                            className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-xs text-white rounded-lg transition-colors"
                        >
                            Connect
                        </button>
                    )}
                </div>
                <p className="text-[10px] text-gray-500 mt-1">B21 tokens will be sent to this address.</p>
            </div>

            {/* Amount Input */}
            <div className="glass-panel p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Contribution Amount (USDT)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder={`Min $${minBuy} - Max $${maxBuy}`}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-500">USDT</div>
                  </div>
                </div>
            </div>

            {/* Tx Hash Input */}
            <div>
                <label className="text-sm text-gray-400 mb-2 block">Transaction Hash</label>
                <div className="relative">
                    <input 
                        type="text" 
                        value={txHash}
                        onChange={(e) => setTxHash(e.target.value)}
                        placeholder="0x..."
                        className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white text-sm focus:border-gold focus:ring-1 focus:ring-gold transition-all outline-none font-mono backdrop-blur-sm"
                    />
                </div>
                <p className="text-[10px] text-gray-500 mt-1">Paste the transaction hash of your USDT transfer here.</p>
            </div>

            {/* Consent Checkbox */}
            <div className="glass-panel p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                    <div className="relative flex items-center">
                        <input 
                            type="checkbox" 
                            checked={consent}
                            onChange={(e) => setConsent(e.target.checked)}
                            className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-gray-600 bg-black checked:border-gold checked:bg-gold transition-all"
                        />
                        <CheckCircle2 className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 text-black opacity-0 peer-checked:opacity-100" />
                    </div>
                    <div className="text-sm text-gray-400 leading-relaxed">
                        <span className="text-white font-bold block mb-1">Investor Consent & Concern</span>
                        I express my interest to participate in the initial distribution of Block21. I understand that my contribution is voluntary and acknowledges my support for the project's vision. I confirm that this transaction represents my consent and concern to be an initial holder.
                    </div>
                </label>
            </div>

            {/* Status Message */}
            {status && (
                <div className={`p-4 rounded-xl text-sm ${status.includes("Success") ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"}`}>
                    {status}
                </div>
            )}

            {/* Submit Button */}
            <button 
                onClick={handleSubmit}
                disabled={loading || !amount || !manualWallet || !consent || !txHash}
                className="w-full py-4 bg-gradient-to-r from-gold to-yellow-600 hover:to-yellow-500 disabled:from-gray-800 disabled:to-gray-800 disabled:text-gray-500 text-black font-bold rounded-xl transition-all shadow-lg shadow-gold/20 flex items-center justify-center gap-2 transform active:scale-[0.98]"
            >
                {loading ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                    </>
                ) : (
                    <>
                        Submit Registration
                    </>
                )}
            </button>
            
            <p className="text-xs text-center text-gray-600 mt-4">
                Limited to 10,000 coins initial allocation. First come, first served.
            </p>

        </div>
    </div>
  );
}
