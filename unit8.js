// unit8.js - 無線網路安全與 IEEE 802.11 加密機制題庫（試題 1 ～ 試題 35）

export const unit8Questions = [
  {
    id: 1,
    question: "「WEP 有設密碼，所以還是比開放網路安全一點」這個說法錯在哪裡？",
    options: {
      a: "WEP 只保護上行流量、完全不保護下行流量",
      b: "WEP 金鑰可被動側錄還原，整網流量都能解開",
      c: "開放網路其實都藏著一層隱形的 WPA3 加密保護",
      d: "WEP 的安全性其實比 WPA2 更高，說法剛好相反"
    },
    answer: "b",
    explanation:
      "WEP 使用 24 位元 IV、RC4 串流加密與線性 CRC-32，在金鑰管理與加密設計上有嚴重缺陷。只要蒐集足夠封包就能還原金鑰，進而解密整網流量，實務上不比開放網路可靠多少，且已屬淘汰標準。"
  },
  {
    id: 2,
    question: "某人家中分享器不斷收到偽造的斷線（Deauthentication）訊框害裝置一直掉線，開啟下列哪一項最能擋住？",
    options: {
      a: "WPS 快速連線",
      b: "隱藏 SSID",
      c: "管理訊框保護（PMF，802.11w）",
      d: "把加密從 WPA2 改成 WEP"
    },
    answer: "c",
    explanation:
      "傳統 802.11 中 Deauthentication、Disassociation 等管理訊框缺乏加密與來源驗證，容易被偽造發送導致裝置斷線。啟用 PMF（Protected Management Frames，802.11w）可保護關鍵管理訊框的完整性與來源驗證，有效防範偽造斷線訊框攻擊。"
  },
  {
    id: 3,
    question: "WEP 為什麼會因為「同一條金鑰流被用兩次」而洩漏內容？",
    options: {
      a: "重複的金鑰流會自動把密碼附在訊框裡面",
      b: "兩筆密文一比對，就露出原始的內容",
      c: "金鑰流一旦重複，網卡就改用明文傳送",
      d: "金鑰流用兩次會讓 AP 當機並送出明文"
    },
    answer: "b",
    explanation:
      "串流加密將明文與金鑰流（Keystream）做 XOR 運算產生密文（C1 = P1 ⊕ K，C2 = P2 ⊕ K）。若同一條金鑰流 K 重複使用，將兩筆密文做 XOR（C1 ⊕ C2 = P1 ⊕ P2）即可消去 K，取得兩段明文的 XOR 結果，進而推敲或還原原始內容。"
  },
  {
    id: 4,
    question: "某公司員工流動頻繁，希望某人離職時能單獨取消他的無線存取而不影響其他人，應採用下列何者？",
    options: {
      a: "802.1X 企業模式，每人一組身分",
      b: "改用較舊的 WEP 加密以方便日後管理",
      c: "把整個網路的 SSID 名稱隱藏起來不廣播",
      d: "讓全公司共用同一組 WPA2-PSK 密碼"
    },
    answer: "a",
    explanation:
      "802.1X 搭配 RADIUS 伺服器可為每位員工或每部裝置配置獨立帳號或數位憑證。人員離職時，只要停用該帳號或撤銷其憑證即可單獨阻斷其連線，無需更動其他員工的設定或全網密碼。"
  },
  {
    id: 5,
    question: "WPA 為什麼能讓當年的舊設備「只更新韌體就升級」，而不必更換無線晶片？",
    options: {
      a: "TKIP 仍使用舊晶片本來就會的 RC4",
      b: "WPA 的金鑰比 WEP 更短所以更省力",
      c: "WPA 把加密改由手機的 CPU 處理",
      d: "WPA 完全不需要任何加密運算"
    },
    answer: "a",
    explanation:
      "WPA 第一代採用的 TKIP 保留了舊無線網卡硬體支援的 RC4 演算法，同時在軟體／韌體層加入每封包金鑰混合、序號防重放與 Michael MIC 等強化機制，因此舊硬體透過韌體更新即可升級。"
  },
  {
    id: 6,
    question: "管理訊框保護（PMF，802.11w）保護的是下列哪一類訊框？",
    options: {
      a: "ACK 與 Block Ack 等控制訊框",
      b: "Deauthentication 等管理訊框",
      c: "下載資料時雙方互傳的 QoS 資料訊框",
      d: "beacon 裡對外公開的 SSID 名稱欄位"
    },
    answer: "b",
    explanation:
      "802.11 訊框分為管理訊框（Management）、控制訊框（Control）與資料訊框（Data）。PMF（802.11w）針對特定管理訊框（如 Deauthentication、Disassociation 與 Robust Action 訊框）提供保護，防止遭偽造或竄改。"
  },
  {
    id: 7,
    question: "四向交握為每一次連線建立、真正用來加密資料的金鑰稱為下列何者？",
    options: {
      a: "SSID",
      b: "PMK",
      c: "MIC",
      d: "PTK"
    },
    answer: "d",
    explanation:
      "四向交握（4-Way Handshake）會以 PMK 為基礎，結合 ANonce、SNonce 與雙方 MAC 位址算出 PTK（Pairwise Transient Key，成對暫時金鑰）。PTK 內含用於單播資料加解密與完整性驗證的工作子金鑰。"
  },
  {
    id: 8,
    question: "一間咖啡廳想提供「免輸入密碼就能連」但又不讓顧客流量在空中明文，最適合採用下列何者？",
    options: {
      a: "關閉所有加密的開放網路",
      b: "WPA2-PSK 設一組公開密碼",
      c: "WEP 設一組簡單密碼",
      d: "WPA3 的 OWE"
    },
    answer: "d",
    explanation:
      "WPA3 的 OWE（Opportunistic Wireless Encryption）專為開放式無線網路設計，使用者無需輸入密碼即可連線，同時在背景自動建立個別加密金鑰保護空中流量，避免明文傳輸。"
  },
  {
    id: 9,
    question: "在 802.1X 中，AP 扮演的 Authenticator 角色主要做下列哪一件事？",
    options: {
      a: "決定每個使用者的上網速率上限",
      b: "產生並保管所有使用者的憑證",
      c: "把身分證明在裝置與伺服器之間轉手",
      d: "直接比對整網共用的那組密碼"
    },
    answer: "c",
    explanation:
      "在 802.1X 架構中，AP 作為 Authenticator，在認證通過前先管制網路埠存取，並負責將 Supplicant（裝置）與 Authentication Server（RADIUS）之間的 EAP 認證封包雙向轉發，最後依伺服器結果放行連線。"
  },
  {
    id: 10,
    question: "為什麼無線網路比有線網路更需要加密？",
    options: {
      a: "訊框以電磁波送出，範圍內誰都收得到",
      b: "無線的傳輸速率一定比有線網路慢上許多",
      c: "無線網路一定使用較弱的處理器來做加密",
      d: "無線訊框裡沒有來源與目的地的位址欄位"
    },
    answer: "a",
    explanation:
      "無線網路透過開放的空中電磁波傳送訊號，不像實體網路線有明確的實體邊界限制；只要在訊號涵蓋範圍內，任何接收設備都可能攔截到空中訊框，因此加密與認證格外重要。"
  },
  {
    id: 11,
    question: "WEP 的初始向量（IV）長度為多少位元？",
    options: {
      a: "48 位元",
      b: "256 位元",
      c: "128 位元",
      d: "24 位元"
    },
    answer: "d",
    explanation:
      "WEP 標頭中的初始向量（IV）長度為 24 位元。由於位元數偏短，在高流量環境下 IV 很快就會循環重複，導致金鑰流重複並增加金鑰被推算的風險。"
  },
  {
    id: 12,
    question: "WPA3 搭配的 OWE 主要解決下列哪一種情境的問題？",
    options: {
      a: "多個 AP 之間漫遊中斷",
      b: "免密碼的開放網路完全不加密",
      c: "分享器發射功率不足",
      d: "舊手機無法連上新分享器"
    },
    answer: "b",
    explanation:
      "傳統免密碼的開放網路（Open Network）空中流量完全未加密，容易遭側錄。OWE 讓免密碼連線也能在背景完成金鑰協商並加密流量，解決開放網路空中明文傳輸的問題。"
  },
  {
    id: 13,
    question: "WEP 用來檢查訊框有沒有被改動的方法是下列何者？",
    options: {
      a: "SAE",
      b: "AES-CCM",
      c: "PBKDF2",
      d: "CRC-32"
    },
    answer: "d",
    explanation:
      "WEP 在訊框尾端附上 ICV（Integrity Check Value），其計算方式為 CRC-32。但 CRC-32 屬於線性校驗碼而非密碼學 MAC，攻擊者可在不知金鑰的情況下依線性特性同步修改 ICV，無法真正防偽。"
  },
  {
    id: 14,
    question: "家用無線網路建議關閉 WPS 的主要原因是下列何者？",
    options: {
      a: "WPS 不支援 5 GHz 頻段",
      b: "WPS 的 PIN 設計有已知弱點",
      c: "WPS 會讓訊號涵蓋變小",
      d: "WPS 會停用 CSMA/CA"
    },
    answer: "b",
    explanation:
      "WPS 的 8 位數 PIN 驗證流程存在已知設計弱點（前半段與後半段分開驗證並可從回應判斷結果），大幅降低暴力破解的嘗試次數，使攻擊者有機會猜出 PIN 進而連入網路，因此實務上建議關閉 WPS。"
  },
  {
    id: 15,
    question: "WPA2 加密後，為什麼 Wireshark 仍看得到訊框的位址與長度等標頭，卻看不到內容？",
    options: {
      a: "標頭比內容重要，所以設計上故意不加密它",
      b: "標頭要讓所有裝置讀到以遵守 CSMA/CA",
      c: "標頭其實是用較弱的 WEP 加密才看得到",
      d: "Wireshark 沒有能力解析加密之後的標頭"
    },
    answer: "b",
    explanation:
      "在共享的無線通道中，周圍裝置需要讀取 MAC 標頭中的位址與持續時間（Duration/ID，用於設定 NAV）等資訊，才能配合 CSMA/CA 進行頻道偵聽、退避與碰撞避免。因此 WPA2 主要加密資料酬載，保留明文標頭。"
  },
  {
    id: 16,
    question: "802.1X 架構中，真正檢查帳號或憑證的角色是下列何者？",
    options: {
      a: "Authentication Server（RADIUS）",
      b: "Supplicant（手機）",
      c: "DHCP 伺服器",
      d: "Authenticator（AP）"
    },
    answer: "a",
    explanation:
      "在 802.1X 架構中，Authentication Server（常見為 RADIUS 伺服器）負責核對使用者帳號密碼或數位憑證、執行 EAP 驗證邏輯，並決定是否授權該裝置存取網路。"
  },
  {
    id: 17,
    question: "使用 PEAP／EAP-TTLS 連校園網路時，裝置「先驗證伺服器憑證」為什麼重要？",
    options: {
      a: "不先驗證伺服器憑證就無法分配到 IP 位址",
      b: "先確認對方是真的學校伺服器，才送出帳密",
      c: "伺服器憑證裡其實直接存著使用者上網密碼",
      d: "先驗證伺服器憑證可以讓整體連線速度更快"
    },
    answer: "b",
    explanation:
      "PEAP 與 EAP-TTLS 會先建立 TLS 通道，再於通道內送出使用者帳號與密碼。若裝置未先驗證伺服器憑證，可能誤連到惡意架設的假冒 AP 或假認證伺服器而洩漏帳密；先驗伺服器身分可確保帳密送往合法伺服器。"
  },
  {
    id: 18,
    question: "WPA3 個人模式用來取代 WPA2-PSK 密碼驗證的方法稱為下列何者？",
    options: {
      a: "WPS",
      b: "CRC-32",
      c: "TKIP",
      d: "SAE"
    },
    answer: "d",
    explanation:
      "WPA3 個人模式採用 SAE（Simultaneous Authentication of Equals，對等同時驗證）取代傳統 WPA2-PSK 的交握驗證方式，透過互動式金鑰建立機制提升抗離線字典破解能力並提供前向保密。"
  },
  {
    id: 19,
    question: "四向交握為什麼能證明雙方都知道密碼，卻不會讓密碼出現在空中？",
    options: {
      a: "手機把密碼拆成四段分別送出以避免被側錄",
      b: "雙方各自算出同一把 PTK，只送亂數與 MIC",
      c: "密碼先用 WEP 加密之後再送到空中給對方",
      d: "AP 會在第一個訊息裡公布正確的密碼供比對"
    },
    answer: "b",
    explanation:
      "四向交握過程中不會傳送密碼本身；AP 與客戶端各自以 PMK 為基礎，結合交換的亂數（Nonce）與 MAC 位址在本地計算 PTK，並透過 MIC 驗證彼此算出的金鑰與訊息是否一致，從而確認雙方擁有相同憑證。"
  },
  {
    id: 20,
    question: "下列哪一種 EAP 方法是由雙方都用數位憑證互相驗證？",
    options: {
      a: "WPA2-PSK",
      b: "PEAP",
      c: "EAP-TTLS",
      d: "EAP-TLS"
    },
    answer: "d",
    explanation:
      "EAP-TLS 要求 Authentication Server 與 Supplicant 雙方都提供數位憑證並進行雙向驗證，安全性高；PEAP 與 EAP-TTLS 則以伺服器憑證建立加密通道，客戶端端多採帳號密碼等內部認證。"
  },
  {
    id: 21,
    question: "在 OpenWrt 把加密設為 psk2+ccmp，對應的是下列哪一種設定？",
    options: {
      a: "WEP，共用靜態金鑰",
      b: "WPA3-SAE，加密用 AES",
      c: "WPA-PSK，加密用 TKIP",
      d: "WPA2-PSK，加密用 AES"
    },
    answer: "d",
    explanation:
      "在 OpenWrt 無線設定中，`psk2` 代表 WPA2-PSK，`ccmp` 代表 AES-CCMP 加密演算法；因此 `psk2+ccmp` 對應的就是「WPA2-PSK，加密用 AES」。"
  },
  {
    id: 22,
    question: "WPA3 的 SAE 為什麼能讓「側錄後離線猜密碼」這條路行不通？",
    options: {
      a: "SAE 在連線過程中其實完全不需要使用密碼",
      b: "每試一個密碼都得與網路互動，網路能限次數",
      c: "SAE 會把密碼加密成無限長讓電腦永遠算不完",
      d: "SAE 會在連續猜錯三次之後就自動燒毀網卡"
    },
    answer: "b",
    explanation:
      "WPA2-PSK 側錄四向交握後可在本地離線高速試算密碼；而 WPA3 的 SAE 每次驗證都需要與網路進行互動式交換，無法單靠側錄封包離線無限制猜測，且 AP 端可對連續失敗的嘗試加以限制。"
  },
  {
    id: 23,
    question: "為什麼要把金鑰分成「固定的 PMK」與「每次連線不同的 PTK」兩層？",
    options: {
      a: "因為 PMK 金鑰太長了，必須切成兩半才送得出去",
      b: "每次連線用不同金鑰，某次出事也不波及其他",
      c: "這樣做可以讓連線的速度一口氣變快一倍",
      d: "PMK 專門負責加密、PTK 專門負責完整性"
    },
    answer: "b",
    explanation:
      "將較長期的 PMK 與每次連線或重新交握衍生的 PTK 分層，能實現金鑰隔離：每次工作階段使用不同暫時金鑰，即使單次工作階段金鑰遭逢異常或攻擊，也能限制影響範圍，不會直接波及所有其他連線。"
  },
  {
    id: 24,
    question: "下列哪一代無線加密技術已被完整破解，實務上應當禁用？",
    options: {
      a: "WEP",
      b: "OWE",
      c: "WPA3",
      d: "WPA2"
    },
    answer: "a",
    explanation:
      "WEP 因 24 位元 IV 易重複、RC4 金鑰排程弱點與線性 CRC-32 等設計缺陷，已被完整破解且有成熟工具可快速還原金鑰，實務上應全面禁用。"
  },
  {
    id: 25,
    question: "加密要同時達成的三件事，下列何者正確？",
    options: {
      a: "完整性、高速率、低功耗",
      b: "機密性、相容性、低延遲",
      c: "身分驗證、廣播、漫遊",
      d: "機密性、完整性、身分驗證"
    },
    answer: "d",
    explanation:
      "無線安全與加密機制的核心目標涵蓋機密性（Confidentiality，防止未授權偷看內容）、完整性（Integrity，確保資料未被竄改）與身分驗證（Authentication，確認通訊對象與金鑰來源合法）。"
  },
  {
    id: 26,
    question: "某分享器要同時服務新手機與 2019 年只支援 WPA2 的舊手機，下列加密設定最合適？",
    options: {
      a: "WPA2／WPA3 混合模式",
      b: "只開 WPA3",
      c: "只開 WEP",
      d: "完全不加密的開放網路"
    },
    answer: "a",
    explanation:
      "WPA2／WPA3 混合模式可同時支援 WPA2 與 WPA3 協商，讓僅支援 WPA2 的 2019 年舊手機順利連線，同時讓支援 WPA3 的新裝置使用較新的安全機制。"
  },
  {
    id: 27,
    question: "WPA2-PSK 的四向交握被旁人側錄之後，會帶來下列哪一種風險？",
    options: {
      a: "對方能立刻看到這次連線下載的全部內容細節",
      b: "對方能透過側錄的交握遠端關閉這部 AP 設備",
      c: "對方能把交握搬回自己電腦離線反覆試密碼",
      d: "對方能把自己的 MAC 位址改成 AP 的 BSSID"
    },
    answer: "c",
    explanation:
      "側錄到 WPA2-PSK 完整的四向交握封包後，攻擊者可在本地離線針對交握中的參數與 MIC 進行字典或暴力猜測密碼；若密碼強度不足被破解，即可進一步推算金鑰並解密流量。"
  },
  {
    id: 28,
    question: "WPA2 的 CCMP 使用下列哪一種加密演算法？",
    options: {
      a: "AES",
      b: "Michael",
      c: "RC4",
      d: "CRC-32"
    },
    answer: "a",
    explanation:
      "CCMP（Counter Mode with CBC-MAC Protocol）是 WPA2 的標準加密協定，底層採用 AES 區塊加密演算法，結合 CTR 模式加密酬載與 CBC-MAC 產生訊息完整性檢查碼（MIC）。"
  },
  {
    id: 29,
    question: "WPA2／WPA3 個人模式的 PMK 是由下列哪些材料導出的？",
    options: {
      a: "AP 的憑證與序號",
      b: "兩個亂數與 MAC",
      c: "密碼與 SSID",
      d: "IV 與 RC4 金鑰"
    },
    answer: "c",
    explanation:
      "在個人模式中，PMK 是由使用者設定的密碼（Passphrase / Password）與網路名稱（SSID）等參數衍生而來；納入 SSID 可讓相同密碼在不同網路名稱下產生不同的 PMK。"
  },
  {
    id: 30,
    question: "WEP 的 IV 有 24 位元，代表它大約有多少種不同的 IV？",
    options: {
      a: "約 1670 萬種",
      b: "約 24 種",
      c: "約 1024 種",
      d: "約 43 億種"
    },
    answer: "a",
    explanation:
      "24 位元二進位可表示 2^24 = 16,777,216 種不同組合，約為 1670 萬種。在繁忙網路中，1670 萬種 IV 很快就會用盡並重複。"
  },
  {
    id: 31,
    question: "「前向保密（forward secrecy）」指的是下列哪一件事？",
    options: {
      a: "密碼日後外流，先前側錄的舊流量也解不開",
      b: "送出的訊框一定會依序送達而不會亂序",
      c: "新的裝置會優先改用比較新的加密演算法",
      d: "密碼輸入錯誤幾次之後就會自動鎖定帳號"
    },
    answer: "a",
    explanation:
      "前向保密（Forward Secrecy）指每次連線使用獨立的暫時金鑰，且彼此無可回推的衍生關聯。即使長期密碼或主金鑰日後外流，攻擊者也無法用它回推並解密過去側錄的舊通訊流量。"
  },
  {
    id: 32,
    question: "在「密碼或帳號外流」這件事上，PSK 與 802.1X 最大的差別是下列何者？",
    options: {
      a: "PSK 外流要全網換密碼，802.1X 可單獨撤銷",
      b: "802.1X 外流時整個 RADIUS 資料庫會自動清空",
      c: "PSK 外流其實完全沒有風險，只有 802.1X 才有",
      d: "兩者都只要把分享器重新開機就會自動換密碼"
    },
    answer: "a",
    explanation:
      "PSK 通常是整網共用同一組密碼，一旦外流往往需要全網更換密碼才能失效；802.1X 為個別使用者或裝置核發獨立身分或憑證，發生外流時可單獨停用帳號或撤銷憑證，不影響其他使用者。"
  },
  {
    id: 33,
    question: "為什麼「隱藏 SSID」對安全幾乎沒有幫助？",
    options: {
      a: "隱藏 SSID 這個設定其實只對 5 GHz 有效",
      b: "隱藏 SSID 會連帶把無線網路的密碼一併公開",
      c: "隱藏 SSID 之後連資料的加密都會自動關閉",
      d: "裝置連線時仍會喊出網路名稱，照樣被得知"
    },
    answer: "d",
    explanation:
      "關閉 Beacon 廣播 SSID 只是不主動喊出名稱，但用戶端裝置在掃描或嘗試連線時仍可能送出包含目標 SSID 的 Probe Request 訊框，旁觀者透過封包監聽仍可得知網路名稱，因此不能視為實質安全防線。"
  },
  {
    id: 34,
    question: "四代無線安全技術依推出年代由早到晚排列，下列何者正確？",
    options: {
      a: "WPA2 → WEP → WPA → WPA3",
      b: "WEP → WPA → WPA2 → WPA3",
      c: "WEP → WPA2 → WPA → WPA3",
      d: "WPA → WEP → WPA2 → WPA3"
    },
    answer: "b",
    explanation:
      "演進順序由早到晚為：WEP（1997）→ WPA（2003 過渡方案）→ WPA2（2004 隨 802.11i 普及，採 AES-CCMP）→ WPA3（2018 推出，導入 SAE 與 OWE 等強化機制）。"
  },
  {
    id: 35,
    question: "WPA（第一代過渡方案）使用的加密協定是下列何者？",
    options: {
      a: "TKIP",
      b: "OWE",
      c: "EAP-TLS",
      d: "CCMP"
    },
    answer: "a",
    explanation:
      "第一代 WPA 作為修補 WEP 弱點的過渡方案，主要採用 TKIP（Temporal Key Integrity Protocol）搭配 MIC 機制；CCMP 則是 WPA2 強制支援的加密協定，OWE 為 WPA3 開放網路加密，EAP-TLS 則為 802.1X 雙向憑證認證方法。"
  }
];
