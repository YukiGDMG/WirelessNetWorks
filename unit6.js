const unit6Data = [
    {
        q: "某 AP 的 beacon 間隔設為 150 TU。每隔多少毫秒送出一個 beacon？",
        options: [
            "146.5 ms",
            "150 ms",
            "15.36 ms",
            "153.6 ms"
        ],
        answer: 3,
        explanation: "1 TU = 1024 µs = 1.024 ms，因此 150 TU = 150 × 1.024 ms = 153.6 ms（選項 D 正確）。其餘選項解析：150 ms 是直接把 1 TU 誤當成 1 ms（1000 µs）；146.5 ms 是誤把 150 除以 1.024（算反了方向）；15.36 ms 則是小數點算錯了一位。"
    },
    {
        q: "AP 會用這個網路基本速率中最低的那一個來送 beacon。主要原因是？",
        options: [
            "法規規定管理訊框一律只能用 1 Mbps",
            "讓範圍內最舊、最遠的 STA 也都聽得懂",
            "低速率的訊框不需要 FCS 來檢查錯誤",
            "讓 beacon 佔用的通道時間盡量地縮短"
        ],
        answer: 1,
        explanation: "Beacon 是廣播給所有裝置用來發現網路的訊框，採用基本速率集合（Basic Rate Set）中最低的速率（抗雜訊能力最強、調變最簡單），才能確保涵蓋範圍邊緣訊號最弱、或硬體最舊的 STA 都能成功解碼（選項 B 正確）。其餘選項解析：法規並未強制限定 1 Mbps（例如停用 802.11b 後最低可用 6 Mbps）；所有 MAC 訊框包含 Beacon 尾端皆帶有 FCS 檢查錯誤；低速率反而會讓 Beacon 佔用更長的通道時間。"
    },
    {
        q: "5 GHz 的 AP 以 6 Mbps 送出一個 360 位元組的 beacon，前導碼約 20 µs。這個 beacon 的傳送時間約為多少？",
        options: [
            "480 µs",
            "80 µs",
            "672 µs",
            "500 µs"
        ],
        answer: 3,
        explanation: "資料位元數 = 360 bytes × 8 = 2880 bits，以 6 Mbps 傳送所需時間 = 2880 ÷ 6 = 480 µs，再加上前導碼 20 µs，總傳送時間 = 480 + 20 = 500 µs（選項 D 正確）。其餘選項解析：480 µs 漏算了前導碼的 20 µs；80 µs 是把 360 位元組直接除以 6（360 ÷ 6 + 20），忘了將位元組乘以 8 換算成位元；672 µs 則是誤用其他速率計算的結果。"
    },
    {
        q: "Wireshark 抓到一個資料訊框，To DS = 0、From DS = 1，位址 1 = 3c:…:10、位址 2 = 70:…:20、位址 3 = 00:…:30。下列敘述何者正確？",
        options: [
            "70:…:20 是手機，00:…:30 是 AP",
            "00:…:30 是 AP，70:…:20 是原始來源",
            "70:…:20 是 AP，00:…:30 是原始來源",
            "3c:…:10 是 AP，00:…:30 是最終目的地"
        ],
        answer: 2,
        explanation: "To DS = 0、From DS = 1 代表訊框是「從分散式系統（有線端）經由 AP 發送給無線終端（下行）」。此時 802.11 三位址定義為：位址 1（RA/DA）= 最終接收手機（3c:…:10）、位址 2（TA/BSSID）= 發送的 AP（70:…:20）、位址 3（SA）= 原始資料來源（00:…:30）（選項 C 正確）。其餘選項解析：將 AP、手機與原始來源的位址對應關係完全顛倒了。"
    },
    {
        q: "802.11 用來設定 beacon 間隔的時間單位 TU（Time Unit），1 TU 等於多少？",
        options: [
            "100 µs",
            "102.4 µs",
            "1024 µs",
            "1000 µs"
        ],
        answer: 2,
        explanation: "IEEE 802.11 標準定義 1 TU（Time Unit）= 1024 µs（微秒），因為電腦系統偏好使用 2 的次方（2¹⁰ = 1024），常見的 100 TU 剛好就是 102.4 ms（選項 C 正確）。其餘選項解析：102.4 µs 少算了 10 倍；1000 µs 是 1 ms，這是常見的整數誤解；100 µs 則完全不符標準。"
    },
    {
        q: "剛打開 Wi-Fi 時，5 GHz 的網路常常比 2.4 GHz 的晚一點出現在清單上。最主要的原因是？",
        options: [
            "手機要等 2.4 GHz 連線成功後，才開始掃 5 GHz",
            "5 GHz 的 beacon 間隔依規定比 2.4 GHz 長得多",
            "DFS 通道只能被動等 beacon，每個通道要停留較久",
            "5 GHz 衰減較大，beacon 常要重送好幾次才收得到"
        ],
        answer: 2,
        explanation: "5 GHz 包含許多雷達共用的 DFS（動態頻率選擇）通道，法規規定終端在確認沒有雷達訊號前不可主動發送 Probe Request，只能採用「被動掃描（Passive Scanning）」，在每個通道停留約 100 ms 以上苦等 AP 自己送出 Beacon，加上 5 GHz 通道數遠多於 2.4 GHz，因此搜尋耗時較長（選項 C 正確）。其餘選項解析：雙頻手機會同時或交錯掃描兩頻段，不需等 2.4 GHz 連上；兩頻段預設 Beacon 間隔皆為 100 TU；Beacon 屬於廣播管理訊框，MAC 層不會因沒收到 ACK 而重傳。"
    },
    {
        q: "DTIM beacon 與一般 beacon 最主要的不同是什麼？",
        options: [
            "它改用最高的速率送出，以縮短佔用的時間",
            "它只送給正在省電的 STA，其他 STA 收不到",
            "只有它會攜帶 TIM，一般的 beacon 不帶 TIM",
            "AP 暫存的廣播與多播訊框會緊接在它之後送出"
        ],
        answer: 3,
        explanation: "一般 Beacon 僅透過 TIM 通知有「單播（Unicast）」暫存資料的省電裝置來領取（需發送 PS-Poll）；而當 DTIM 計數器倒數至 0 的 DTIM Beacon 發出後，AP 會緊接著直接把緩衝區中暫存的「廣播（Broadcast）與多播（Multicast）」資料群發出去，讓所有在該時間點醒來的省電裝置一次收齊（選項 D 正確）。其餘選項解析：DTIM Beacon 仍用最低基本速率廣播，所有 STA 都收得到；每個 Beacon 都會攜帶 TIM 資訊元素。"
    },
    {
        q: "一般的資料訊框，Duration 欄位預留的是哪一段時間？",
        options: [
            "這個資料訊框本身的傳送時間",
            "距離下一個 beacon 的剩餘時間",
            "DIFS 加上平均退避的時間",
            "SIFS 加上 ACK 的時間"
        ],
        answer: 3,
        explanation: "當周圍其他裝置聽到這個資料訊框時，資料訊框本身正在空中傳送，因此 Duration 欄位要預約的是「這個資料訊框結束之後，緊接著還要佔用通道的時間」，也就是「一個 SIFS 加上接收端回傳 ACK 所需的時間」（選項 D 正確）。其餘選項解析：資料訊框本身的傳送時間不用寫在自己的 Duration 裡（收到時已經傳完了）；Duration 並非用來計算下一個 Beacon 倒數，也不是用來包含競爭前的 DIFS 與退避。"
    },
    {
        q: "下列哪一個屬於「控制訊框」？",
        options: [
            "PS-Poll",
            "Null",
            "Probe Response",
            "Association Request"
        ],
        answer: 0,
        explanation: "802.11 訊框分為管理、控制、資料三大類。PS-Poll（Power Save Poll，省電裝置醒來向 AP 領取暫存資料的短訊框）與 RTS、CTS、ACK 同屬於「控制訊框（Control Frame）」（選項 A 正確）。其餘選項解析：Null（空資料訊框，常用於通知 AP 切換省電狀態）屬於「資料訊框（Data Frame）」；Probe Response 與 Association Request 則屬於「管理訊框（Management Frame）」。"
    },
    {
        q: "在監聽模式下用 Wireshark 抓到的 802.11 封包，最前面有一段 Radiotap 標頭。它記錄的是什麼？",
        options: [
            "發送端為了加密與認證而加上的額外資訊",
            "網卡接收時附上的通道、速率與訊號強度",
            "802.11 MAC 標頭中的 Frame Control 欄位",
            "AP 在 beacon 中宣告的 SSID 與安全設定"
        ],
        answer: 1,
        explanation: "Radiotap 標頭並不是真正透過無線電波在空中傳送的 802.11 協定欄位，而是本地監聽網卡的驅動程式在收到封包時，額外附加上去的實體層量測資訊（例如接收頻道頻率、調變速率、RSSI 訊號強度、雜訊與時間戳記），方便封包分析軟體除錯（選項 B 正確）。其餘選項解析：加密認證資訊在 MAC 標頭後的加密標頭（如 CCMP Header）；Frame Control 是標準 802.11 MAC 標頭的第一個欄位；SSID 與安全設定則是 Beacon 本體的資訊元素（IE）。"
    },
    {
        q: "Frame Control 中的 Retry 位元被設為 1，代表什麼？",
        options: [
            "這個訊框是一次重傳",
            "AP 那裡還有暫存的訊框待領",
            "要求接收端重送上一個訊框",
            "發送端接下來要進入省電狀態"
        ],
        answer: 0,
        explanation: "802.11 MAC 標頭中 Frame Control 的 Retry 位元（1 bit）設為 1，代表這個訊框因為前一次未收到 ACK 而重新傳送（重傳訊框），接收端可搭配 Sequence Number 判斷是否已收過重複的封包（選項 A 正確）。其餘選項解析：「AP 還有暫存訊框待領」是 More Data 位元；「通知 AP 進入省電狀態」是 Power Management 位元；Wi-Fi MAC 層沒有主動要求對方重傳上一個訊框的欄位。"
    },
    {
        q: "某 AP 的 beacon 間隔為 100 TU（102.4 ms），DTIM 週期設為 4。只在 DTIM beacon 醒來的手機，每隔多久醒來一次？",
        options: [
            "25.6 ms",
            "307.2 ms",
            "409.6 ms",
            "102.4 ms"
        ],
        answer: 2,
        explanation: "DTIM 週期為 4 代表每 4 個 Beacon 才有 1 個是 DTIM Beacon，因此手機每隔 4 × 102.4 ms = 409.6 ms 才需要喚醒無線電接收一次（選項 C 正確）。其餘選項解析：102.4 ms 是每個 Beacon 都醒來（DTIM = 1）的間隔；307.2 ms 是 DTIM = 3 的時間；25.6 ms 則是把 102.4 誤除以 4 的結果。"
    },
    {
        q: "SSID（網路名稱）最長可以有多少位元組？",
        options: [
            "48 位元組",
            "32 位元組",
            "6 位元組",
            "64 位元組"
        ],
        answer: 1,
        explanation: "依據 IEEE 802.11 標準規範，SSID 資訊元素的長度欄位（Length）規定其內容最長為 32 個位元組（Bytes），若使用 UTF-8 中文名稱（每個中文字佔 3 Bytes），最多只能輸入 10 個中文字（選項 B 正確）。其餘選項解析：6 位元組是 MAC 位址長度（48 bits）；48 位元組與 64 位元組（WPA2-PSK 十六進位金鑰長度）皆非 SSID 的長度上限。"
    },
    {
        q: "許多校園與企業網路會停用 802.11b 的速率（1、2、5.5、11 Mbps），讓最低速率提高到 6 Mbps。這樣做的主要好處與代價是？",
        options: [
            "beacon 能傳得更遠，但佔用的通道時間也會跟著增加",
            "AP 的發射功率會變大，但上行的訊號依然沒有改善",
            "手機的耗電大幅降低，但 DTIM 的間隔必須跟著拉長",
            "beacon 佔用時間大減，但極舊的 802.11b 裝置連不上"
        ],
        answer: 3,
        explanation: "停用 1、2 Mbps 後，AP 改用 6 Mbps 送出 Beacon 與廣播訊框，傳送時間直接縮短為原來的六分之一（大幅釋放通道空口時間、減少多 SSID 拖慢網路的問題）；代價則是僅支援古老 802.11b 的裝置會因為聽不懂 6 Mbps OFDM 訊號而無法連線（選項 D 正確）。其餘選項解析：提高速率會讓解調門檻變高（涵蓋變小而非傳更遠），且不會改變 AP 發射功率或強制拉長 DTIM 間隔。"
    },
    {
        q: "校園裡許多部 AP 透過有線網路相連，並且都使用同一個網路名稱，讓使用者走到哪裡都連得上。這樣的整體稱為什麼？",
        options: [
            "DS（分散式系統）",
            "IBSS（獨立基本服務集）",
            "ESS（延伸服務集）",
            "BSS（基本服務集）"
        ],
        answer: 2,
        explanation: "將多個基礎服務集（BSS，即各部 AP）透過分散式系統（DS，通常是有線乙太網路）串接起來，並共享同一個 SSID 讓終端無縫漫遊的整體網路架構，稱為「延伸服務集（ESS, Extended Service Set）」（選項 C 正確）。其餘選項解析：BSS 是單一部 AP 涵蓋的無線範圍；DS 僅指連接各 AP 的骨幹網路；IBSS 則是不經過任何 AP、裝置點對點互連的 Ad-hoc 模式。"
    },
    {
        q: "在 Wireshark 中只顯示 beacon 訊框，應使用下列哪一個顯示篩選條件？",
        options: [
            "wlan.fc.type_subtype == 0x08",
            "wlan.fc.type_subtype == 0x0b",
            "wlan.fc.type_subtype == 0x05",
            "wlan.fc.type_subtype == 0x04"
        ],
        answer: 0,
        explanation: "在 802.11 管理訊框（Type = 0）中，Beacon 的 Subtype 編號為 8（十六進位 0x08），因此 Wireshark 顯示篩選器語法為 wlan.fc.type_subtype == 0x08（選項 A 正確）。其餘選項解析：0x04 是 Probe Request；0x05 是 Probe Response；0x0b 則是 Authentication（身份認證）訊框。"
    },
    {
        q: "在一般有 AP 的 Wi-Fi 網路中，同一間教室的兩支手機要互傳資料，資料會怎麼走？",
        options: [
            "先送到 AP，再由 AP 轉送給另一支手機",
            "由訊號較強的那一支手機負責代為轉送",
            "兩支手機在空中直接互傳，不經過 AP",
            "先經 AP 送到路由器，再由路由器繞回來"
        ],
        answer: 0,
        explanation: "在基礎建設模式（Infrastructure BSS）下，所有無線封包都必須經由 AP 集中中繼轉送（先從手機 A 以 To DS=1 傳給 AP，再由 AP 以 From DS=1 轉發給同一個 BSS 內的手機 B），即使兩支手機就放在彼此旁邊也無法直接空中對傳（選項 A 正確）。其餘選項解析：直接空中對傳是 IBSS 或 Wi-Fi Direct；同一個子網路（BSS）內的第二層 MAC 轉送由 AP 直接完成，不需要往上送到第三層路由器繞行。"
    },
    {
        q: "手機連上 AP 後送出 DHCP Discover，它在 IP 層是廣播封包。這個訊框在空中會不會有 ACK？",
        options: [
            "不會，DHCP 由 IP 層自己負責重送，不需要 ACK",
            "不會，DHCP Discover 是廣播，廣播都沒有 ACK",
            "會，空中的位址 1 是 AP，屬於單一裝置",
            "會，但 ACK 是由 DHCP 伺服器經有線網路送回"
        ],
        answer: 2,
        explanation: "雖然 DHCP Discover 在第三層（IP 層，255.255.255.255）與有線乙太網路層是廣播封包，但手機在無線端發送時，802.11 標頭的位址 1（RA，直接接收端）填的是「單一 AP 的 BSSID」，屬於第二層無線單播傳送，因此 AP 收到後必須回傳 ACK 確認（之後再由 AP 轉成有線廣播給全網段）（選項 C 正確）。其餘選項解析：只有在空中的位址 1 為 ff:ff:ff:ff:ff:ff（如 AP 下行群發廣播）時才沒有 ACK；ACK 是 802.11 MAC 層機制，由 AP 直接在無線端回覆，不會來自有線端的 DHCP 伺服器。"
    },
    {
        q: "某手機要被動掃描 5 GHz 的 8 個 DFS 通道，AP 的 beacon 間隔為 102.4 ms，每個通道至少停留一個 beacon 間隔。掃完這些通道至少要多久？",
        options: [
            "800 ms",
            "102.4 ms",
            "819.2 ms",
            "160 ms"
        ],
        answer: 2,
        explanation: "被動掃描無法主動發探測要求，必須在每個通道完整聆聽至少一個 Beacon 間隔以確保不會錯過 AP 的廣播，因此總耗時至少為 8 個通道 × 102.4 ms = 819.2 ms（約 0.82 秒）（選項 C 正確）。其餘選項解析：800 ms 是把 102.4 ms 粗略當成 100 ms 計算的結果；102.4 ms 僅為單一通道的停留時間；160 ms 則是主動掃描（每個通道約 20 ms × 8）的估算時間，不適用於禁止主動發射的 DFS 通道。"
    },
    {
        q: "接收端收到一個資料訊框，其序號與前一個剛收過的訊框相同，而且 Retry 位元為 1。接收端會怎麼處理？",
        options: [
            "回 ACK，但把內容丟掉、不交給上層",
            "回 ACK，並把內容再交給上層一次",
            "不回 ACK，並要求發送端換新序號重送",
            "不回 ACK，把內容直接丟掉、不交給上層"
        ],
        answer: 0,
        explanation: "這種情況通常發生在「接收端第一次已成功收到資料，但回傳的 ACK 在空中遺失」，導致發送端誤以為失敗而重傳。接收端透過相同序號與 Retry=1 辨識出這是重複封包，因此會把重複的資料內容丟棄（避免上層收到兩份相同資料），但「必須再回傳一次 ACK」，否則發送端會一直重傳到上限為止（選項 A 正確）。其餘選項解析：若不回 ACK 會引發無止盡重傳；若交給上層則會造成資料重複。"
    },
    {
        q: "STA 的 AID（Association ID）是從哪一個訊框中取得的？",
        options: [
            "Reassociation Request",
            "Probe Response",
            "Association Response",
            "Authentication"
        ],
        answer: 2,
        explanation: "當 STA 通過認證（Authentication）並送出關聯請求（Association Request）後，AP 會在核准的「Association Response（關聯回應）」訊框中分配一個 1～2007 的獨特編號給該裝置，稱為 AID（Association ID），後續省電模式下的 TIM 點名就是用這個 AID 位元圖來標示誰有暫存資料（選項 C 正確）。其餘選項解析：Probe Response 僅用於掃描階段回報 AP 能力；Authentication 僅驗證身份；Reassociation Request 是漫遊時由手機發出的請求。"
    },
    {
        q: "最基本的 802.11 MAC 標頭（不含第四個位址、QoS Control 等額外欄位）長多少位元組？",
        options: [
            "14 位元組",
            "18 位元組",
            "24 位元組",
            "30 位元組"
        ],
        answer: 2,
        explanation: "標準 802.11 資料或管理訊框的基本 MAC 標頭包含：Frame Control (2B) + Duration/ID (2B) + Address 1 (6B) + Address 2 (6B) + Address 3 (6B) + Sequence Control (2B) = 24 位元組（尾端的 FCS 4B 屬於表尾 Trailer 而非標頭）（選項 C 正確）。其餘選項解析：14 位元組是有線乙太網路（Ethernet II）的標頭長度；18 位元組是以太網標頭加上 4B FCS；30 位元組則是無線橋接（WDS，To DS=1 且 From DS=1）啟用第 4 個位址（+6B）後的標頭長度。"
    },
    {
        q: "有線乙太網路沒有「管理訊框」，802.11 卻需要一整類管理訊框。主要原因是什麼？",
        options: [
            "無線容易被竊聽，需要管理訊框來加密資料",
            "無線容易碰撞，需要管理訊框來取代 ACK",
            "沒有實體的線，加入與離開都得用訊框宣告",
            "無線速率較低，需要額外的訊框來協調速率"
        ],
        answer: 2,
        explanation: "有線網路只要把網路線插上交換器埠口，實體層通電即代表連線建立，拔線即代表斷開；但無線網路沒有實體線路，裝置必須透過空中發送 Beacon、Probe、Authentication、Association 與 Disassociation 等「管理訊框」來搜尋基地台、宣告加入與通知離開（選項 C 正確）。其餘選項解析：加密資料是資料訊框搭配安全演算法的職責；確認收妥是控制訊框 ACK 的功能；速率協調則透過實體層前導碼與速率自適應演算法完成。"
    },
    {
        q: "Sequence Control 欄位中的序號（sequence number）佔幾個位元？",
        options: [
            "16 位元，可表示 0～65535",
            "4 位元，可表示 0～15",
            "8 位元，可表示 0～255",
            "12 位元，可表示 0～4095"
        ],
        answer: 3,
        explanation: "2 位元組（16 bits）的 Sequence Control 欄位由兩部分組成：低位 4 bits 是 Fragment Number（分段編號，0～15），高位 12 bits 才是 Sequence Number（訊框序號，可表示 2¹² = 4096 個編號，即 0～4095 循環使用）（選項 D 正確）。其餘選項解析：16 位元是整個 Sequence Control 欄位的總長度；4 位元是分段編號的長度；8 位元則不符標準定義。"
    },
    {
        q: "某教室在 2.4 GHz 第 1 通道上聽得到 4 部 AP，每部都廣播 2 個 SSID。每個 beacon 約 2.6 ms，beacon 間隔 102.4 ms。Beacon 約佔用多少比例的通道時間？",
        options: [
            "20%",
            "10%",
            "5%",
            "2.5%"
        ],
        answer: 0,
        explanation: "同通道上總共有 4 部 AP × 2 個 SSID = 8 個獨立的虛擬 BSSID，每個 BSSID 每隔 102.4 ms 都要各自送出一個 Beacon，因此每 102.4 ms 內花在傳送 Beacon 的總時間 = 8 × 2.6 ms = 20.8 ms。通道佔用比例 = 20.8 ÷ 102.4 ≈ 20.3%，最接近 20%（選項 A 正確，這也說明為何同一部 AP 不宜設定過多 SSID）。其餘選項解析：10% 是漏算了每部 AP 廣播 2 個 SSID（只算 4 個 Beacon）；2.5% 則是只算了單一 Beacon 的佔比。"
    },
    {
        q: "某 AP 把 DTIM 週期從 1 改成 3。對只在 DTIM beacon 醒來的手機有什麼影響？",
        options: [
            "較耗電，因為每次要多醒來聽兩個 beacon",
            "較省電，而且廣播訊息也會更快送達",
            "較省電，但廣播訊息要等較久才會送達",
            "耗電不變，因為仍要在每個 beacon 醒來"
        ],
        answer: 2,
        explanation: "DTIM 週期從 1 改成 3 後，手機從「每個 Beacon（102.4 ms）都醒來」變成「每 3 個 Beacon（307.2 ms）才醒來一次」，無線電模組休眠時間變長因此更省電；但代價是 AP 暫存的廣播與多播封包必須等到 DTIM=0 的那一次 Beacon 才能群發，平均等待延遲會變長（選項 C 正確）。其餘選項解析：醒來次數減少為三分之一，故耗電量降低而非增加或維持不變，廣播訊息也因此變慢而非變快。"
    },
    {
        q: "BSSID 用來識別一個 BSS。實務上，BSSID 通常就是什麼？",
        options: [
            "由網路名稱（SSID）換算而成的編號",
            "AP 在有線網路上所使用的 IP 位址",
            "AP 那一個無線介面的 MAC 位址",
            "預設閘道路由器的 MAC 位址"
        ],
        answer: 2,
        explanation: "BSSID（Basic Service Set Identifier）是一個 48 位元（6 位元組）的硬體識別碼，在基礎建設模式下，它直接就是該 AP 無線網路卡介面的實體 MAC 位址（若開啟多個 SSID，則會以該 MAC 尾碼遞增產生虛擬 MAC）（選項 C 正確）。其餘選項解析：BSSID 與文字名稱 SSID 之間沒有數學換算關係；IP 位址屬於第三層邏輯位址；預設閘道器的 MAC 是有線端另一台路由器的位址，並非無線基地台的 BSSID。"
    },
    {
        q: "手機以 Wi-Fi Direct 直接把畫面投影到電視上時，兩台裝置之間是什麼架構？",
        options: [
            "兩台輪流當 AP，每隔一段時間交換角色",
            "其中一台臨時兼任 AP，另一台當 STA",
            "兩台都連上家中 AP，由 AP 代為轉送",
            "兩台都以 IBSS（ad hoc）模式對等互連"
        ],
        answer: 1,
        explanation: "Wi-Fi Direct（Wi-Fi P2P）並不是傳統缺乏管理與省電能力的 IBSS 模式，而是讓兩台裝置在連線前先透過交握協商，由其中一方（例如電視或手機）在軟體層臨時扮演「Group Owner（GO，功能等同於微型 AP）」，另一方則作為 Client（STA）連入，從而享有完整的 WPA2 加密與 QoS 機制（選項 B 正確）。其餘選項解析：角色一旦建立便固定，不會每隔一段時間輪流交換；Wi-Fi Direct 屬於點對點直連，不需經過家中無線分享器。"
    },
    {
        q: "手機主動詢問附近有哪些網路時，送出的是哪一種訊框？",
        options: [
            "Probe Request",
            "Association Request",
            "Beacon",
            "Authentication"
        ],
        answer: 0,
        explanation: "在主動掃描（Active Scanning）模式下，終端裝置會主動在各通道廣播「Probe Request（探測請求）」管理訊框，詢問附近有哪些 AP（可指定特定 SSID 或使用萬用字元掃描全部），範圍內的 AP 收到後便會回覆 Probe Response（選項 A 正確）。其餘選項解析：Beacon 是 AP 定期主動廣播的訊框；Authentication 是認證階段；Association Request 則是確定要連上某部 AP 時送出的關聯請求。"
    },
    {
        q: "AP 廣播 Beacon 訊框時，位址 1 填的是什麼？",
        options: [
            "預設閘道路由器的 MAC 位址",
            "廣播位址 ff:ff:ff:ff:ff:ff",
            "發送這個 beacon 的 AP 的 BSSID",
            "目前訊號最強的那一台 STA"
        ],
        answer: 1,
        explanation: "802.11 標頭的位址 1（Address 1）永遠代表「直接接收端（RA / DA）」。由於 Beacon 是要宣告給範圍內所有已知與未知的裝置聆聽，因此位址 1 必須填入第二層廣播位址 ff:ff:ff:ff:ff:ff（而發送該 Beacon 的 AP BSSID 則是填在位址 2 與位址 3）（選項 B 正確）。其餘選項解析：閘道器 MAC 與單一 STA 皆非廣播目標，AP 的 BSSID 是發送端而非接收端。"
    },
    {
        q: "AP 定期廣播的 Beacon 訊框，屬於 802.11 的哪一類訊框？",
        options: [
            "管理訊框",
            "資料訊框",
            "控制訊框",
            "實體層前導碼"
        ],
        answer: 0,
        explanation: "IEEE 802.11 將 MAC 層訊框分為三大類：管理（Management, Type=0）、控制（Control, Type=1）與資料（Data, Type=2）。Beacon 用於宣告網路存在、同步時鐘與公告支援能力，屬於標準的「管理訊框」（選項 A 正確）。其餘選項解析：控制訊框僅負責通道存取與確認（如 RTS/CTS/ACK/PS-Poll）；資料訊框負責承載上層封包；實體層前導碼則是加在所有 MAC 訊框最前端的實體層同步訊號。"
    },
    {
        q: "手機經由 AP 把資料送往路由器時，若 802.11 訊框只寫「手機 → 路由器」兩個位址，會發生什麼問題？",
        options: [
            "AP 會收下這個訊框，但只能以廣播方式轉送",
            "路由器會直接從空中收下，AP 變得完全多餘",
            "AP 不知道這個訊框該由自己收，也不會回 ACK",
            "訊框仍可送達，只是 AP 無法統計各台的流量"
        ],
        answer: 2,
        explanation: "在無線區域網路中，手機與有線路由器之間必須透過 AP 進行第二層中繼橋接。若訊框只寫手機（來源）與路由器（最終目的地）兩個位址，空中監聽的 AP 看到接收端位址並不是自己的 BSSID，就會直接忽略丟棄該訊框且不回傳 ACK，導致封包根本無法轉進有線網路（這正是 802.11 需要三個位址的原因）（選項 C 正確）。其餘選項解析：有線路由器沒有無線網卡收不到空中訊號，AP 也不會收下不屬於自己的單播訊框。"
    },
    {
        q: "學校天花板上的 AP 與家用分享器相比，下列敘述何者正確？",
        options: [
            "天花板 AP 通常只負責無線與有線之間的轉送",
            "天花板 AP 會依照 IP 位址決定封包往哪裡送",
            "天花板 AP 也負責分配 IP 位址給手機（DHCP）",
            "家用分享器只有 AP 功能，所以還要接路由器"
        ],
        answer: 0,
        explanation: "企業與校園佈建的瘦型 AP（Thin AP / 基地台）本質上是第二層的「無線與有線橋接器」，專注於將無線 802.11 訊框轉換為有線 802.3 乙太網訊框往後端交換器送；而 DHCP 分配 IP、NAT 轉換與第三層路由決策則交由後端獨立的閘道器或核心伺服器負責（選項 A 正確）。其餘選項解析：純 AP 不看 IP 位址做路由，也不負責 DHCP；家用無線分享器則是把「數據機/路由器 + 交換器 + DHCP + AP」全部整合在同一台盒子裡的複合設備。"
    },
    {
        q: "下列哪一項標準讓 AP 提供「附近還有哪些 AP、在哪些通道」的清單，使手機漫遊時只需掃描少數幾個通道？",
        options: [
            "802.11w",
            "802.11v",
            "802.11k",
            "802.11r"
        ],
        answer: 2,
        explanation: "IEEE 802.11k（無線電資源管理，Radio Resource Measurement）讓目前連線的 AP 透過 Neighbor Report（鄰居報告）告知手機周遭相鄰 AP 的 BSSID 與所在頻道，使手機在準備漫遊時無需盲目掃描全部幾十個頻道，大幅縮短掃描時間與省電（選項 C 正確）。其餘選項解析：802.11r 是快速 BSS 轉換（預先處理金鑰，加速漫遊認證）；802.11v 是網路管理（AP 可引導或建議終端切換至負載較輕的 AP）；802.11w 則是受保護的管理訊框（PMF）。"
    },
    {
        q: "下列哪一項標準讓手機事先處理好與新 AP 的金鑰，漫遊過去之後幾乎不必重做四向交握？",
        options: [
            "802.11k",
            "802.11w",
            "802.11r",
            "802.11v"
        ],
        answer: 2,
        explanation: "IEEE 802.11r（Fast BSS Transition，快速漫遊轉換）允許終端在漫遊切換之前，就透過有線骨幹網路或空中預先完成與目標新 AP 的加密金鑰協商（將金鑰衍生步驟合併進認證與重關聯訊框中），省去傳統重做完整 802.1X 認證與四向交握的數百毫秒延遲，確保語音通話不斷線（選項 C 正確）。其餘選項解析：802.11k 是提供鄰居 AP 清單；802.11v 是網路負載平衡引導；802.11w 是管理訊框加密保護。"
    },
    {
        q: "手機從 AP1 走向 AP2，過了中間點之後 AP2 的訊號已經比較強，手機卻仍連在 AP1 上。最主要的原因是？",
        options: [
            "手機要等訊號跌破門檻才找，且換 AP 會中斷連線",
            "AP1 不允許已經和它關聯的手機自行換到 AP2",
            "手機同時只收得到 AP1 的 beacon，看不到 AP2",
            "802.11 規定漫遊的交接時機要由 AP 來決定"
        ],
        answer: 0,
        explanation: "在傳統 802.11 架構中，漫遊（Roaming）的發動權完全掌握在終端（手機）手中。由於切換 AP 涉及掃描、認證、重關聯與金鑰交握，過程中會造成短暫網路中斷與額外耗電，因此手機作業系統都設有「漫遊觸發門檻（Roam Trigger，例如 RSSI 跌破 −70 dBm）」，只要原 AP1 訊號還沒低於門檻，手機就不會主動尋找新 AP（俗稱黏滯用戶端 Sticky Client 現象）（選項 A 正確）。其餘選項解析：AP1 無法阻止手機漫遊；手機隨時都能收到 AP2 的 Beacon；交接時機是由終端而非 AP 決定。"
    },
    {
        q: "在 WPA2 個人版的網路上輸入錯誤的密碼，連線最早會在哪一個步驟失敗？",
        options: [
            "認證（Authentication）",
            "四向交握",
            "關聯（Association）",
            "DHCP 取得 IP 位址"
        ],
        answer: 1,
        explanation: "在 WPA2-Personal（PSK）連線流程中，第一步的「802.11 開放系統認證（Open System Authentication）」與第二步的「關聯（Association）」都只是交換基本能力並建立連線狀態，完全不驗證 Wi-Fi 密碼；直到第三步進行「EAPOL 四向交握（4-Way Handshake）」驗證雙方由密碼算出的 PMK 是否一致時，AP 發現 MIC 雜湊值不符才會拒絕並踢除連線（選項 B 正確）。其餘選項解析：認證與關聯階段皆會順利通過；四向交握失敗後根本不會進入取得 IP 的 DHCP 階段。"
    },
    {
        q: "實驗一的 AP 設備發出 WNLAB-24 與 WNLAB-5 兩個 SSID，WiFiAnalyzer 顯示兩個不同的 BSSID，而且常常只差最後幾碼。最合理的解釋是？",
        options: [
            "2.4 與 5 GHz 兩個介面各當一個網路的 AP",
            "兩個 SSID 屬於同一個 ESS，只是頻段不同",
            "BSSID 由 SSID 名稱換算，名稱不同所以不同",
            "AP 為了保護隱私，會定期隨機改變 BSSID"
        ],
        answer: 0,
        explanation: "雙頻無線基地台內部具備 2.4 GHz 與 5 GHz 兩張獨立的無線射頻網路卡（Radio Interface），各自建立一個獨立的 BSS 並廣播對應的網路名稱，而廠商出廠燒錄網卡硬體位址時通常會配發連號的 MAC 位址，因此兩個介面的 BSSID 僅在最後幾碼相差 1（選項 A 正確）。其餘選項解析：兩者名稱不同且各自獨立，並非同一個 ESS；BSSID 是網卡硬體 MAC，不會由名稱換算，AP 也不會定期隨機更換 BSSID（隨機 MAC 是手機端的功能）。"
    },
    {
        q: "AP 送出 Deauthentication 或 Disassociation 之後，手機要重新使用網路，兩種情況所需的步驟有何不同？",
        options: [
            "兩種情況都只要重新關聯就好，原本的認證狀態完全不受影響",
            "Deauthentication 要重新認證再關聯；Disassociation 重新關聯即可",
            "Disassociation 要重新認證再關聯；Deauthentication 重新關聯即可",
            "兩種情況都要從掃描開始，重新找到網路之後再認證與關聯"
        ],
        answer: 1,
        explanation: "802.11 連線狀態分為「未認證 → 已認證（Authenticated）→ 已關聯（Associated）」三個階層。收到「Disassociation（解除關聯）」僅退回上一層（仍保有認證狀態），因此直接發送 Reassociation/Association 即可恢復；但收到「Deauthentication（解除認證）」會直接退回最原始的未認證狀態（同時自動解除關聯），因此必須從「重新認證（Authentication）」開始，通過後再進行關聯（選項 B 正確）。其餘選項解析：其餘三者皆混淆了認證與關聯的階層相依關係。"
    },
    {
        q: "在沒有啟用 PMF（802.11w）的網路上，攻擊者能偽造 Deauthentication 訊框把別人的手機踢下線。根本原因是？",
        options: [
            "手機會自動執行範圍內任何一部 AP 送來的指令",
            "Deauthentication 用最低速率送，特別容易被干擾",
            "四向交握產生的金鑰會以明文附在管理訊框中",
            "傳統的管理訊框沒有保護，無法確認是誰送的"
        ],
        answer: 3,
        explanation: "早期的 802.11 設計只對「資料訊框」進行加密與完整性保護，而 Beacon、Deauthentication 等「管理訊框」全部以明文傳送且沒有任何數位簽章或訊息認證碼（MIC），因此攻擊者只需偽造 AP 的 MAC 位址並廣播一封 Deauthentication 訊框，受害手機便無法分辨真偽而乖乖斷線（啟用 802.11w PMF 即是為了解決此漏洞）（選項 D 正確）。其餘選項解析：手機只聽從目前關聯的那部 AP，但無法驗證發送者身份；這屬於協定設計缺乏身份驗證的漏洞，並非實體層速率干擾，金鑰也絕不會明文附在管理訊框中。"
    }
];
