
import { useState } from "react";
import { THEMES } from "../constants";
import { useThemeStore } from "../store/useThemeStore";
import { Send, Info, Palette, Eye } from "lucide-react";

const PREVIEW_MESSAGES = [
  { id: 1, content: "Namaste 🙏", isSent: false },
  { id: 2, content: "Namaste 🙏", isSent: true },
  { id: 3, content: "How are you?", isSent: false },
  { id: 4, content: "I'm good", isSent: true },
  { id: 5, content: "What bout you?", isSent: true },
  
];

const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();
  const [selectedOption, setSelectedOption] = useState("preview"); // Default to preview

  return (
    <div className="h-screen container mx-auto px-4 pt-20 max-w-5xl">
      <div className="space-y-6">
        {/* Navigation */}
        <div className="flex gap-4 border-b pb-3">
          <button
            className={`btn ${selectedOption === "preview" ? "btn-active" : ""}`}
            onClick={() => setSelectedOption("preview")}
          >
            <Eye size={16} /> Preview
          </button>
          <button
            className={`btn ${selectedOption === "theme" ? "btn-active" : ""}`}
            onClick={() => setSelectedOption("theme")}
          >
            <Palette size={16} /> Theme
          </button>
          <button
            className={`btn ${selectedOption === "about" ? "btn-active" : ""}`}
            onClick={() => setSelectedOption("about")}
          >
            <Info size={16} /> About
          </button>
        </div>

        {/* Preview Section */}
        {selectedOption === "preview" && (
          <div>
            <h3 className="text-lg font-semibold mb-3">Preview</h3>
            <div className="rounded-xl border border-base-300 overflow-hidden bg-base-100 shadow-lg">
              <div className="p-4 bg-base-200">
                <div className="max-w-lg mx-auto">
                  {/* Mock Chat UI */}
                  <div className="bg-base-100 rounded-xl shadow-sm overflow-hidden">
                    {/* Chat Header */}
                    <div className="px-4 py-3 border-b border-base-300 bg-base-100">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-content font-medium">
                        </div>
                        <div>
                          <h3 className="font-medium text-sm">Dhruv Gour</h3>
                          <p className="text-xs text-base-content/70">Online</p>
                        </div>
                      </div>
                    </div>

                    {/* Chat Messages */}
                    <div className="p-4 space-y-4 min-h-[200px] max-h-[200px] overflow-y-auto bg-base-100">
                      {PREVIEW_MESSAGES.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.isSent ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`
                              max-w-[80%] rounded-xl p-3 shadow-sm
                              ${message.isSent ? "bg-primary text-primary-content" : "bg-base-200"}
                            `}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p
                              className={`
                                text-[10px] mt-1.5
                                ${message.isSent ? "text-primary-content/70" : "text-base-content/70"}
                              `}
                            >
                              12:00 PM
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 border-t border-base-300 bg-base-3100">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          className="input input-bordered flex-1 text-sm h-10"
                          placeholder="Type a message..."
                          value="This is a preview"
                          readOnly
                        />
                        <button className="btn btn-primary h-10 min-h-0">
                          <Send size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Theme Selection */}
        {selectedOption === "theme" && (
          <div>
            <h2 className="text-lg font-semibold">Choose a Theme</h2>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 mt-3">
              {THEMES.map((t) => (
                <button
                  key={t}
                  className={`group flex flex-col items-center gap-1.5 p-2 rounded-lg transition-colors ${
                    theme === t ? "bg-base-200" : "hover:bg-base-200/50"
                  }`}
                  onClick={() => setTheme(t)}
                >
                  <div className="relative h-8 w-full rounded-md overflow-hidden" data-theme={t}>
                    <div className="absolute inset-0 grid grid-cols-4 gap-px p-1">
                      <div className="rounded bg-primary"></div>
                      <div className="rounded bg-secondary"></div>
                      <div className="rounded bg-accent"></div>
                      <div className="rounded bg-neutral"></div>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium truncate w-full text-center">
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* About Section */}
        {selectedOption === "about" && (
          <div>
            <h3 className="text-lg font-semibold mb-3">About</h3>
            <div className="p-4 bg-base-200 rounded-xl">
              <p className="text-sm">This chat app is designed to provide a seamless messaging experience.</p>
              <h4 className="text-md font-semibold mt-3">Developed By:</h4>
              <p className="text-sm mt-1">
                Team Dev Fusion.
                <br />
              </p>
              <h4 className="text-md font-semibold mt-3">Members</h4>
              <p className="text-sm mt-1">
                <li>Dhruv Gour</li>
                <li>Homesh Ghorse</li>
                <li>Kapil Carpenter</li>
                <li>Mayank Kurmi</li>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPage;
