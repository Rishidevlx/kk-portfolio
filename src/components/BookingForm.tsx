import { useState } from "react";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MessageSquare, 
  Send, 
  Check, 
  User, 
  Mail, 
  Phone, 
  ExternalLink,
  ChevronRight,
  AlertCircle
} from "lucide-react";
import { engagementModels, contactMeta } from "../data";

export default function BookingForm() {
  const [selectedModel, setSelectedModel] = useState(engagementModels[0].title);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("14:30"); // Default standard time
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [phone, setPhone] = useState(""); // Visitor's phone or WhatsApp
  const [submitted, setSubmitted] = useState(false);

  // Analyze the selected date
  const getDayInfo = (dateString: string) => {
    if (!dateString) return null;
    const selectedDate = new Date(dateString);
    const day = selectedDate.getDay();
    const isWeekend = day === 0 || day === 6; // Sunday or Saturday
    return {
      isWeekend,
      dayName: selectedDate.toLocaleDateString("en-US", { weekday: "long" }),
      formattedDate: selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    };
  };

  const dayInfo = getDayInfo(date);

  // Generate WhatsApp text
  const generateMessageText = () => {
    const formattedDateStr = dayInfo ? dayInfo.formattedDate : "To Be Decided";
    const dayNameStr = dayInfo ? `(${dayInfo.dayName})` : "";
    
    return `Hello Karunakaran,
I would like to request an Advisory Engagement:

• Service: ${selectedModel}
• Proposed Date: ${formattedDateStr} ${dayNameStr}
• Preferred Time: ${time} IST
• Contact Name: ${name || "[Your Name]"}
• Contact Email: ${email || "[Your Email]"}

Discussion Brief:
${notes || "Discussing technology architecture, ERP strategies or AI validation."}`;
  };

  const handleWhatsAppAction = () => {
    const text = encodeURIComponent(generateMessageText());
    // Direct WhatsApp API link. Karunakaran's phone is not explicitly provided,
    // so we construct a shareable link. If kk123karuna wishes, he can add his target phone number,
    // or visitors can send it directly. We will provide a clean link. 
    // We can also let the visitor send it to Karunakaran via his wa.me if we construct a placeholder 
    // or standard URL. We can advise of the click-to-chat format.
    // Let's target Karunakaran's email and standard whatsapp share format for maximum convenience.
    // Let's check: if we open WhatsApp we can use an open wa.me link. Let's use a generic wa.me api share
    const whatsappUrl = `https://api.whatsapp.com/send?phone=918754659759&text=${text}`;
    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
  };

  const handleMailAction = () => {
    const subject = encodeURIComponent(`Tech Advisory Booking Request - ${name}`);
    const body = encodeURIComponent(generateMessageText());
    const mailtoUrl = `mailto:${contactMeta.email}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <div id="booking-widget" className="p-[1px] bg-gradient-to-b from-black/10 to-transparent rounded-2xl overflow-hidden shadow-2xl">
      <div className="bg-white rounded-2xl p-6 md:p-8">
        
        {/* Availability Badges */}
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-purple-500/5 border border-purple-500/15">
            <span className="w-2 h-2 rounded-full bg-purple-400 mt-1.5 animate-pulse shrink-0"></span>
            <div>
              <p className="text-xs font-semibold text-purple-800 tracking-wider uppercase font-display">Weekends Only</p>
              <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">Highly available, flexible hours.</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <div>
              <p className="text-xs font-semibold text-amber-800 tracking-wider uppercase font-display">Weekdays Core</p>
              <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">After 2:00 PM IST / 6:00 PM AEST (2h limit).</p>
            </div>
          </div>
        </div>

        <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2 font-display">
          Configure Your Advisory Session
        </h3>
        <p className="text-xs text-slate-600 mb-6">
          Schedule consultation, review architecture, or explore AI strategies directly. Select your details and choose WhatsApp or Email.
        </p>

        <div className="space-y-5">
          {/* Service/Model Selector */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-widest mb-2 font-display">
              Engagement Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {engagementModels.map((model) => (
                <button
                  key={model.title}
                  type="button"
                  onClick={() => setSelectedModel(model.title)}
                  className={`text-left p-3 rounded-xl border text-xs transition-all duration-300 ${
                    selectedModel === model.title
                      ? "bg-purple-500/10 border-purple-500 text-purple-900 font-bold bg-purple-50"
                      : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  <p className="font-semibold text-xs">{model.title}</p>
                  <p className="text-[10px] text-slate-600 mt-1 line-clamp-1">
                    {model.duration} • {model.bestFor || "Consultation"}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Preferred Date */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-widest mb-2 font-display">
                Proposed Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 focus:outline-none focus:border-purple-500 transition-colors bg-white border-slate-300 shadow-sm"
                />
              </div>
            </div>

            {/* Preferred Time */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-widest mb-2 font-display">
                Time (IST / Coimbatore)
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 focus:outline-none focus:border-purple-500 transition-colors bg-white border-slate-300 shadow-sm"
              />
            </div>
          </div>

          {/* Conditional Guidance based on Date picked */}
          {dayInfo && (
            <div className={`p-3 rounded-xl flex items-start gap-2.5 text-xs ${
              dayInfo.isWeekend 
                ? "bg-emerald-500/5 border border-emerald-500/15 text-emerald-800" 
                : "bg-amber-500/5 border border-amber-500/15 text-amber-800"
            }`}>
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-bold font-display">
                  {dayInfo.isWeekend ? "Weekend Slot Selected" : "Weekday Slot Selected"}
                </p>
                <p className="text-[11px] opacity-80 mt-0.5">
                  {dayInfo.isWeekend 
                    ? `Excellent! Saturday and Sunday are highly flexible times.` 
                    : `Please note: I am available after 2:00 PM IST (6:00 PM AEST) on weekdays.`}
                </p>
              </div>
            </div>
          )}

          {/* Personal Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-widest mb-2 font-display">
                Your name
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600">
                  <User size={13} />
                </span>
                <input
                  type="text"
                  placeholder="E.g., Dr. Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3.5 py-3 text-slate-900 focus:outline-none focus:border-purple-500 transition-colors bg-white border-slate-300 shadow-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-widest mb-2 font-display">
                Your Email
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600">
                  <Mail size={13} />
                </span>
                <input
                  type="email"
                  placeholder="E.g., name@institution.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3.5 py-3 text-slate-900 focus:outline-none focus:border-purple-500 transition-colors bg-white border-slate-300 shadow-sm"
                />
              </div>
            </div>
          </div>

          {/* Discussion brief */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-widest mb-2 font-display">
              Brief on what you want to build/discuss
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3.5 text-slate-600">
                <MessageSquare size={13} />
              </span>
              <textarea
                rows={3}
                placeholder="E.g. Validating an ERP student workflow automation OR reviewing an AI product mvp outline."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3.5 py-3 text-slate-900 focus:outline-none focus:border-purple-500 transition-colors bg-white border-slate-300 shadow-sm resize-none"
              />
            </div>
          </div>

          {/* Live Message Preview container */}
          <div className="p-3.5 rounded-xl bg-white border border-slate-200">
            <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
              Draft Message Preview
            </p>
            <pre className="text-[10px] text-purple-800/80 font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed py-1">
              {generateMessageText()}
            </pre>
          </div>

          {/* Action Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            
            {/* WhatsApp CTA */}
            <button
              type="button"
              onClick={handleWhatsAppAction}
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] active:bg-[#1da850] text-[#080808] font-bold text-xs py-3.5 px-4 rounded-xl transition-all duration-300 shadow-md cursor-pointer group"
            >
              <Phone size={14} className="fill-[#080808]" />
              WhatsApp Message
              <ExternalLink size={12} className="opacity-70 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Email Direct booking */}
            <button
              type="button"
              onClick={handleMailAction}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-bold text-xs py-3.5 px-4 rounded-xl transition-all duration-300 shadow-lg cursor-pointer group"
            >
              <Send size={14} />
              Email Advisory Request
              <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>

          </div>

          {submitted && (
            <div className="text-center bg-purple-500/10 border border-purple-500/20 text-purple-800 text-[11px] py-2 px-3 rounded-lg flex items-center justify-center gap-2">
              <Check size={14} className="text-green-400" />
              Engagement drafted successfully! Opening requested client...
            </div>
          )}

          {/* Availability disclosure */}
          <p className="text-[10px] text-slate-600 text-center leading-relaxed">
            Coimbatore, Tamil Nadu, India • Scheduled in Indian Standard Time (IST) • 24/48 Hour Reply Cycle
          </p>
        </div>

      </div>
    </div>
  );
}
