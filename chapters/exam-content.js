/* 考題頁的內容整理：由 tools/build-exam-content.js 從各章「❓ 問答閱讀筆記」產生，不要手改 */
window.EXAM_CONTENT = [
 {
  "id": "c1",
  "ch": "c1",
  "title": "C1 視覺機器學習模型",
  "groups": [
   {
    "title": "機器學習與深度學習（2.3）",
    "items": [
     {
      "at": "c1:1",
      "label": "機器學習（ML）與深度學習（DL）",
      "html": "<ul>\n<li>關係：AI ⊃ ML ⊃ DL。ML 是「接觸越多資料、表現越好」的演算法；DL 是 ML 的子集，用<strong>多層神經網路</strong>從大量資料中學習。</li>\n<li>關鍵差別在<strong>特徵擷取</strong>：ML 要<strong>人工擷取特徵</strong>，再交給分類模型；DL 由同一個神經網路<strong>同時做特徵擷取＋分類</strong>，特徵是模型自己學的。</li>\n<li>ML 依資料分成監督式（有標籤）、非監督式（無標籤）、強化學習（靠回饋獎勵）。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：ML 像是老師先告訴你「看顏色、看形狀」再判斷；DL 是直接給你看一大堆照片，讓你自己歸納出要看哪裡。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：判斷蘋果：ML 要人先算好「紅色像素比例 0.8、圓度 0.9」這種特徵再丟給 SVM；DL 直接把 224×224×3 = 150,528 個像素值丟進神經網路，特徵由網路自己學。</p>\n</div>"
     }
    ]
   },
   {
    "title": "SVM、Kernel Trick、KNN、PCA（2.4～2.6）",
    "items": [
     {
      "at": "c1:2",
      "label": "支持向量機（SVM）",
      "html": "<p>支持向量機（Support Vector Machine, SVM）是監督式分類演算法，目標是找一個<strong>最佳超平面（hyperplane）</strong>區分不同類別，同時<strong>最大化間隔（Margin）</strong>：讓兩類資料點離超平面越遠越好，新資料進來時才能維持高準確率。</p>\n<p>缺點：不適合大資料集（找超平面很耗時）；非線性資料處理有限（kernel 與調參難選）；原本為二分類設計，多分類要「一對一」或「一對多」轉換。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：在兩群點中間畫一條「馬路」，SVM 要把馬路拓到最寬，馬路中線就是超平面，路寬就是 Margin。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：兩條候選分界線都能把貓狗分開：A 線離最近的點 0.5、B 線離最近的點 2。SVM 選 B，因為新資料稍微偏一點也不會跑到另一邊。</p>\n</div>"
     },
     {
      "at": "c1:3",
      "label": "核技巧（Kernel Trick）",
      "html": "<p>當資料<strong>無法用一條線（超平面）切開</strong>（線性不可分）時，用 Kernel Trick 把資料<strong>投影到更高維的空間</strong>，在高維空間裡就能用超平面切開。</p>\n<p>直覺例子：一維數線上「中間一類、兩邊另一類」切不開；加上 \\(x^2\\) 當第二維後，就能用一條水平線分開。<span class=\"tag add\">補充</span></p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：平面上切不開，就把資料「抬高」一個維度，在高處就能用一刀切開。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：一維資料：A 類在 x = −0.5、0、0.5，B 類在 x = −2、2，一條線切不開。加上 x² 當第二維：A 類的 x² 是 0.25、0、0.25，B 類是 4、4，用「x² = 1」這條水平線就分開了。</p>\n</div>"
     },
     {
      "at": "c1:4",
      "label": "K 最近鄰（KNN）",
      "html": "<p>K 最近鄰（K-Nearest Neighbors, KNN）以<strong>距離</strong>判斷類別：① 算新樣本和所有訓練樣本的距離 ② 取最近的 K 個鄰居 ③ <strong>多數決</strong>。K 通常設<strong>奇數</strong>，避免票數各半。距離可用歐幾里得或曼哈頓距離。</p>\n<p>缺點：計算效率低（預測時要和所有樣本算距離）；<strong>高維度資料表現不佳</strong>（距離概念失效）；無法處理非線性關係。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：想知道新同學屬於哪一群，就看離他最近的 K 個人大多是哪一群。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：K = 3，新樣本最近的三個鄰居是貓（距離 1.0）、貓（1.4）、狗（1.8），2 票對 1 票 → 判成貓。若 K = 2 可能 1 比 1 平手，所以 K 取奇數。</p>\n</div>"
     },
     {
      "at": "c1:5",
      "label": "主成分分析（PCA）",
      "html": "<p>主成分分析（Principal Component Analysis, PCA）是<strong>降維</strong>技術：在保留主要資訊的同時減少特徵數量，把資料投影到<strong>變異性最大的方向</strong>（主成分）。</p>\n<p>CV 應用：圖像降維（例如邊緣偵測只用灰階，資料剩 1/3，計算更快）、圖像去噪。限制：只能做<strong>線性降維</strong>，對非線性資料處理有限，可能遺失細節。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：把資料轉到「最能看出差異」的方向，只留前面幾個方向，就能用更少的數字描述同一件事。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：一群點 (1, 1.1)、(2, 1.9)、(3, 3.2) 幾乎排在 y = x 這條線上，PCA 把這條斜線當第一主成分，每個點只要記「沿著線走多遠」一個數字，2 維變 1 維，資訊幾乎沒丟。</p>\n</div>"
     }
    ]
   },
   {
    "title": "神經網路的訓練（2.8～2.14）",
    "items": [
     {
      "at": "c1:6",
      "label": "激活函數（Activation Function）",
      "html": "<p>為了<strong>引入非線性</strong>。沒有激活函數，疊再多層也只等於一層線性模型，學不出彎曲的決策邊界。</p>\n<p>常見：Sigmoid（輸出 0～1，二元分類輸出層）、tanh、<strong>ReLU</strong>（計算快、正值區梯度為 1，比 Sigmoid 不容易梯度消失）、Leaky ReLU、ELU；多類別輸出層用 Softmax（機率加總為 1）。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：Activation Function 是每個神經元的「開關曲線」，讓網路能畫出彎的分界線，而不只是直線。</p>\n<p><strong>🔢 例子</strong>：輸入 x = −2：ReLU 輸出 0、Sigmoid 輸出 0.119、tanh 輸出 −0.964、Leaky ReLU 輸出 −0.2。</p>\n</div>"
     },
     {
      "at": "c1:7",
      "label": "損失函數（Loss Function）",
      "html": "<p>衡量<strong>預測值和真實值之間的差距</strong>，作為調整權重的依據；訓練目標就是把 Loss 降到最小。</p>\n<ul>\n<li>分類：<strong>交叉熵（Cross-Entropy）</strong>。例：正確類別機率 0.9 → \\(-\\ln0.9\\approx0.105\\)；機率越低，損失越大。</li>\n<li>迴歸：<strong>均方誤差（MSE）</strong>或<strong>平均絕對誤差（MAE）</strong>。MSE 對大誤差罰得重；MAE 對離群值較不敏感。</li>\n</ul>"
     },
     {
      "at": "c1:8",
      "label": "梯度下降（Gradient Descent）與學習率（Learning Rate）",
      "html": "$$w\\leftarrow w-\\alpha\\,\\frac{\\partial L}{\\partial w}$$\n<p>反向傳播算出 Loss 對每個權重的梯度後，<strong>沿梯度的反方向</strong>更新權重，讓 Loss 一步步變小。學習率 \\(\\alpha\\) 決定每一步走多大，是需要調整的<strong>超參數</strong>：</p>\n<ul>\n<li>太大：更新過快，可能<strong>跳過最佳解</strong>、震盪甚至發散。</li>\n<li>太小：更新過慢，收斂很久，可能<strong>無法到達最佳解</strong>。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：梯度告訴你「往哪邊是上坡」，往反方向走一步就是下坡；學習率是每步的步幅。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：w = 3、梯度 ∂L/∂w = 2、α = 0.1 → 新的 w = 3 − 0.1 × 2 = 2.8。若 α = 10，w 會變成 3 − 20 = −17，一步跳太遠，就是「跳過最佳解」。</p>\n</div>"
     },
     {
      "at": "c1:9",
      "label": "優化器（Optimizer）",
      "html": "<p>優化器根據訓練損失調整模型參數，是梯度下降的改良版：</p>\n<ul>\n<li><strong>SGD</strong>（隨機梯度下降）：每次用一筆或一個 batch 的資料算梯度；更新快，但波動、收斂不穩定，而這個波動可能幫助<strong>跳出 local minima</strong>。</li>\n<li><strong>Momentum</strong>：加上慣性（上一步的移動），在平坦處或梯度為 0 的地方仍會前進，有機會衝過小山丘，也減少抖動。</li>\n<li><strong>RMSProp</strong>：自動調整每個參數的學習率。</li>\n<li><strong>Adam</strong>：<strong>結合 Momentum 與 RMSProp</strong>，同時考慮動量方向與自適應學習率，是常用的預設選擇。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：SGD 像蒙眼摸著坡下山；Momentum 像推著有慣性的球下山；RMSProp 會在陡的方向自動放小步；Adam 兩個都用。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：Momentum：上一步移動 −0.5，這一步梯度剛好是 0（平地），一般 GD 會停住，Momentum 仍會帶著慣性繼續往前走一段。</p>\n</div>"
     }
    ]
   }
  ]
 },
 {
  "id": "c2",
  "ch": "c2",
  "title": "C2 卷積神經網路（CNN）",
  "groups": [
   {
    "title": "CNN 的直覺與卷積（2.1～2.3）",
    "items": [
     {
      "at": "c2:1",
      "label": "濾波器是特徵偵測器",
      "html": "<p>人分辨貓狗靠的是鬍鬚、臉型、眼睛等<strong>特徵</strong>。CNN 讓模型<strong>自己學會偵測</strong>這些特徵，不需要人工設計。</p>\n<ul>\n<li>每一個<strong>濾波器（Filter／Kernel）</strong>就是一個特徵偵測器，專門找一種形狀（例如上邊、左邊、垂直邊緣）。</li>\n<li>濾波器裡的數字一開始是隨機的，用反向傳播與梯度下降學出來（C1）。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：一個 Filter 就像一個只會找某一種東西的放大鏡，例如專找「直線邊緣」，放大鏡上的數字是訓練學來的。</p>\n</div>"
     },
     {
      "at": "c2:2",
      "label": "卷積（Convolution）與特徵圖（Feature Map）",
      "html": "<p>濾波器在輸入圖上滑動，每到一個位置就把框住的區域和濾波器<strong>對應位置相乘，再全部相加</strong>，得到一個數字。所有位置的結果組成<strong>特徵圖（Feature Map）</strong>，標出「哪裡有這個特徵」。</p>\n<p>注意：是<strong>逐格相乘再加總</strong>，不是矩陣乘法。例：講義 5×5 輸入卷 3×3 濾波器，左上角 \\(=2\\)，整張輸出是 3×3。</p>"
     },
     {
      "at": "c2:3",
      "label": "垂直邊緣偵測器",
      "html": "<p>濾波器每列是 \\(1,0,-1\\)，等於「左邊減右邊」。框住的區域左亮右暗時，相減的差很大 → 輸出大值；整片一樣亮（或一樣暗）時左右抵消 → 輸出 0。</p>\n<p>講義例：輸入每列 \\(1,1,0,0,0\\)（左亮右暗）→ 輸出每列 \\(3,3,0\\)，大值 3 出現在亮暗交界。</p>"
     },
     {
      "at": "c2:4",
      "label": "彩色圖（RGB）的卷積",
      "html": "<ul>\n<li><strong>濾波器的深度要等於輸入的通道數</strong>：RGB 有 3 個通道，3×3 的濾波器其實是 3×3×3。</li>\n<li>三個通道各自相乘後<strong>全部加總</strong>（再加 bias），每個位置只輸出一個數 → 一個濾波器得到一張特徵圖。</li>\n<li><strong>輸出深度 = 濾波器的數量</strong>。例：\\(5\\times5\\times3\\) 卷 2 個 \\(3\\times3\\times3\\) → \\(3\\times3\\times2\\)。</li>\n</ul>"
     }
    ]
   },
   {
    "title": "卷積層的超參數：Filter、Padding、Stride（2.4～2.6）",
    "items": [
     {
      "at": "c2:5",
      "label": "卷積層的超參數",
      "html": "<p>四個：<strong>Kernel size</strong>（濾波器大小 k×k）、<strong>Depth</strong>（濾波器數量）、<strong>Padding</strong>（外圍補幾圈 0）、<strong>Stride</strong>（每次移動幾格）。</p>\n<p>小濾波器（1×1、3×3）抓邊緣、紋理等細節，參數少；大濾波器（5×5、7×7）看大範圍，但參數多。現代 CNN 多用多層 3×3：兩層 3×3 看到的範圍等於一個 5×5，權重 18 比 25 少，還多一次非線性。<span class=\"tag add\">補充</span></p>"
     },
     {
      "at": "c2:6",
      "label": "Padding",
      "html": "<p>Padding 是在輸入圖片外圍補 0。主要有兩個目的：</p>\n<ol>\n<li><strong>避免 feature map 越卷越小</strong>：沒有 padding 時每做一次卷積尺寸就縮小（5×5 卷 3×3 → 3×3），模型較深時特徵圖會很快縮到太小；補一圈 0（5×5 → 7×7）後輸出可維持 5×5。</li>\n<li><strong>增加邊緣／角落像素的貢獻</strong>：沒有 padding 時，角落像素只會被卷積到一次，中間像素卻會被卷積很多次，邊緣資訊容易被忽略（padding 1 後角落變成 4 次）。</li>\n</ol>\n<p>常用組合：3×3 濾波器、stride 1 配 padding 1，輸出和輸入同尺寸（same padding）。</p>"
     },
     {
      "at": "c2:7",
      "label": "Stride",
      "html": "<p>Stride 是濾波器每次移動的格數。stride 越大，輸出 feature map 越小。</p>\n<p>好處：<strong>增加訓練效率、減少重複使用相同的像素、控制 feature map 的大小</strong>。例：5×5 卷 3×3，stride 1 → 3×3；stride 2 → 2×2。</p>"
     },
     {
      "at": "c2:8",
      "label": "輸出尺寸計算",
      "html": "$$m=\\left\\lfloor\\frac{n+2p-f}{s}\\right\\rfloor+1=\\frac{28+2\\times0-5}{1}+1=24$$\n<p>\\(n\\)：輸入邊長 28；\\(f\\)：filter 邊長 5；\\(p\\)：padding 0；\\(s\\)：stride 1。<strong>答：24×24</strong>（用 \\(N_f\\) 個 filter 時深度為 \\(N_f\\)）。計算題要寫出公式與代入過程。</p>\n<p>同一個公式也適用池化：2×2、stride 2 → 邊長減半。除不盡時 ⌊ ⌋ 無條件捨去，例如 \\(n=6,f=3,s=2\\) → \\(\\lfloor3/2\\rfloor+1=2\\)。</p>"
     }
    ]
   },
   {
    "title": "ReLU 與 Pooling（2.7～2.8）",
    "items": [
     {
      "at": "c2:9",
      "label": "ReLU",
      "html": "<p>\\(\\text{ReLU}(x)=\\max(0,x)\\)：負數變 0、正數保留。講義給三個理由：</p>\n<ol>\n<li><strong>正負意義分開處理</strong>：正值代表「由暗到亮」、負值代表「由亮到暗」時，下一層只能乘同一個權重，一個加分另一個就自動扣分，兩種特徵綁在一起（天使與魔鬼的比喻）。</li>\n<li><strong>引入非線性</strong>：沒有激活函數時，疊再多層線性運算都能合併成一層。</li>\n<li><strong>計算快、訓練穩定</strong>：只要比大小；正值區梯度永遠是 1，不像 Sigmoid／Tanh 會梯度消失。</li>\n</ol>\n<p>缺點：為了學負向特徵可能要多佔用 filter；<strong>Dying ReLU</strong>：神經元一直輸出負值時梯度為 0，永久停止學習（可改用 LeakyReLU、ELU）。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：ReLU 就是「負的歸零、正的照留」。</p>\n<p><strong>🔢 例子</strong>：卷積輸出一列是 (−3, 2, 0.5, −1) → ReLU 後變成 (0, 2, 0.5, 0)。</p>\n</div>"
     },
     {
      "at": "c2:10",
      "label": "Pooling",
      "html": "<p>Pooling（池化，又稱 Subsampling／Downsampling）的主要目的是<strong>縮小 feature map 的尺寸，在不丟失重要資訊的情況下減少後續的計算量與訓練參數</strong>。</p>\n<ul>\n<li>原因：<strong>相鄰像素通常具有相似的特徵</strong>，用一個值（Max Pooling 取最大值）代表一個區塊即可。</li>\n<li>讓模型<strong>不受微小特徵差異（例如些微位移）影響</strong>。</li>\n<li>常用設定：2×2、stride 2、no padding → 高寬減半、<strong>深度不變</strong>；Pooling <strong>沒有可訓練參數</strong>。</li>\n<li>注意：stride 太大會丟失重要資訊。</li>\n</ul>\n<p>種類：Max Pooling（取最大）、Average Pooling（取平均）、Sum Pooling（加總）。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：把相鄰的一小格合成一個代表值，圖變小，但重要的特徵還在。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：2×2 區塊 [[1, 3], [2, 4]]：Max Pooling 取 4、Average Pooling 取 2.5、Sum Pooling 取 10。4×4 的 Feature Map 用 2×2、stride 2 → 變成 2×2，深度不變。</p>\n</div>"
     }
    ]
   },
   {
    "title": "全連接層、參數量與超參數（2.9～2.11）",
    "items": [
     {
      "at": "c2:11",
      "label": "全連接層（Fully Connected Layer）",
      "html": "<p>全連接層（Fully Connected Layer，又稱 Dense Layer）負責<strong>整合前面卷積層與池化層抽出的特徵，並據此完成分類</strong>。</p>\n<ul>\n<li>進入 FC 前先把多維 feature map <strong>展平（Flatten）</strong>成一維向量。</li>\n<li>每個節點都和下一層每個節點相連，把各處偵測到的局部特徵組合起來做整體判斷。</li>\n<li>最後一層節點數 = 類別數，接 <strong>Softmax</strong> 輸出各類別機率。</li>\n<li>FC 通常是參數最多的部分（講義 MNIST 例子約佔 98%）。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：前面的卷積層負責「找零件」，FC 層負責「看零件組合判斷是什麼」。</p>\n<p><strong>🔢 例子</strong>：講義 MNIST CNN：12×12×64 展平成 9,216 個數 → FC 128 個節點 → 輸出 10 個節點 → Softmax 得到 0～9 各自的機率。</p>\n</div>"
     },
     {
      "at": "c2:12",
      "label": "參數量計算",
      "html": "$$\\text{Conv}=(f\\times f\\times d+1)\\times N_f,\\qquad \\text{FC}=(L+1)\\times N$$\n<p>\\(d\\) 是<strong>輸入深度</strong>，\\(+1\\) 是每個濾波器（節點）的 bias。</p>\n<ul>\n<li>Conv_1：輸入 28×28×1，32 個 3×3：\\((9\\times1+1)\\times32=320\\) → 26×26×32</li>\n<li>Conv_2：輸入深度已是 32：\\((9\\times32+1)\\times64=18{,}496\\) → 24×24×64</li>\n<li>Max Pool → 12×12×64，Flatten → 9,216（都是 0 參數）</li>\n<li>FC 128：\\((9{,}216+1)\\times128=1{,}179{,}776\\)；輸出 10 類：\\((128+1)\\times10=1{,}290\\)</li>\n<li>合計 <strong>1,199,882</strong>，FC 那層約佔 98%。</li>\n</ul>\n<p>易錯：RGB 輸入、16 個 3×3 → \\((3\\times3\\times3+1)\\times16=448\\)。講義那頁寫成 160 是把深度當成 1 <span class=\"tag chk\">待確認</span>。</p>"
     },
     {
      "at": "c2:13",
      "label": "參數（Parameter）與超參數（Hyperparameter）",
      "html": "<ul>\n<li><strong>參數</strong>：<strong>訓練過程中由模型自己學習</strong>的變數，又稱可學習參數或權重，例如 filter 的權重與 bias、FC 的權重與 bias，由梯度下降與反向傳播更新。</li>\n<li><strong>超參數</strong>：<strong>訓練前由人手動設定</strong>、模型不會自己學的值，例如 filter 大小與數量、stride、padding、節點數、激活函數、learning rate、batch size、epoch 數、Dropout rate；通常看 Validation 結果調整。</li>\n<li>沒有可訓練參數的層：ReLU、Max Pooling、Flatten。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：參數是模型自己學的「答案」，超參數是人在開始前決定的「規則」。</p>\n<p><strong>🔢 例子</strong>：同一個 Conv 層：3×3 大小、32 個 Filter、stride 1 是超參數（人設定）；那 320 個權重與 bias 是參數（訓練學出來）。</p>\n</div>"
     }
    ]
   },
   {
    "title": "為什麼 CNN 有用（2.12）",
    "items": [
     {
      "at": "c2:14",
      "label": "CNN 比全連接網路有效的原因",
      "html": "<p>作答時寫出這些名詞：</p>\n<ol>\n<li><strong>參數共享（Parameter Sharing）</strong>：同一個 filter 的參數在整張圖不同位置重複使用，偵測相同的特徵，參數量和輸入圖片大小無關。</li>\n<li><strong>連接稀疏性（Sparsity of Connections）</strong>：輸出的每個值只由輸入的一小塊像素（例如 3×3）計算，大幅減少參數量。例：28×28 的圖用全連接產生 26×26×32 = 21,632 個節點，要 \\(784\\times21{,}632=16{,}959{,}488\\) 個參數；CNN 的 Conv_1 只要 320 個。參數少 → 訓練快、較不易 overfitting。</li>\n<li><strong>不變性（Invariance）</strong>：特徵不論出現在圖片哪個位置都偵測得到；搭配 Pooling，對微小位移也不敏感。</li>\n</ol>\n<p>另可補充：CNN 直接在二維上卷積，<strong>保留空間結構</strong>（全連接要先攤平，上下左右相鄰的關係就消失了），並能<strong>自動學習特徵</strong>，層數越深組合出越複雜的特徵。</p>"
     }
    ]
   }
  ]
 },
 {
  "id": "c3",
  "ch": "c3",
  "title": "C3 模型品質與改進",
  "groups": [
   {
    "title": "資料集與評估（2.1～2.4）",
    "items": [
     {
      "at": "c3:1",
      "label": "Training／Validation／Test",
      "html": "<ul>\n<li><strong>Training set</strong>：讓模型<strong>學習參數</strong>，每個 epoch 用梯度下降與反向傳播更新權重。</li>\n<li><strong>Validation set</strong>：<strong>訓練期間</strong>公正評估模型（每個 epoch 結束算 loss 與 accuracy），用來<strong>調整超參數、挑選最佳模型、判斷 overfitting 或 Early Stopping</strong>，不用來更新權重。</li>\n<li><strong>Test set</strong>：模型<strong>從未看過</strong>的資料，<strong>訓練全部結束後只用一次</strong>，評估最終的泛化能力。</li>\n</ul>\n<p>注意：Test 不能拿來調模型，否則評估結果會過度樂觀。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：Training 是課本、Validation 是模擬考、Test 是正式考試；正式考試只考一次，不能考完再回去改。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：10,000 張圖分成 7,000 張訓練、1,500 張驗證、1,500 張測試。</p>\n</div>"
     },
     {
      "at": "c3:2",
      "label": "Loss、Accuracy 曲線與混淆矩陣（Confusion Matrix）",
      "html": "<ul>\n<li>Training loss 一直下降、Validation loss 卻開始上升（或兩者 Accuracy 差距拉大）→ 開始 <strong>overfitting</strong>。</li>\n<li>Accuracy 只有一個數字，看不出模型在<strong>每個類別</strong>的對錯。混淆矩陣列出「真實 vs 預測」的每一格，能找出表現較差的類別、容易把誰誤認成誰（例：MNIST 的 4 常被判成 9）。</li>\n</ul>"
     },
     {
      "at": "c3:3",
      "label": "Precision、Recall、Accuracy",
      "html": "<ul>\n<li><strong>Accuracy</strong>：所有樣本中預測正確的比例 \\(\\dfrac{TP+TN}{TP+TN+FP+FN}\\)。</li>\n<li><strong>Precision</strong>：<strong>被預測為正的</strong>樣本中真的是正的比例（預測為陽性的可信度）\\(\\dfrac{TP}{TP+FP}\\)。</li>\n<li><strong>Recall</strong>（＝ Sensitivity、TPR）：<strong>實際為正的</strong>樣本中被正確找出的比例（有沒有漏抓）\\(\\dfrac{TP}{TP+FN}\\)。</li>\n</ul>\n<p>類別不平衡時 Accuracy 可能很高但模型不好，要搭配 Precision 與 Recall；兩者通常有取捨，例如疾病篩檢重視 Recall，避免漏掉病人。F1 是兩者的調和平均。</p>\n<p>講義 COVID 例：TP=90、FN=10、FP=5、TN=40 → Accuracy ≈ 0.897、Precision ≈ 0.947、Recall = 0.9。</p>"
     }
    ]
   },
   {
    "title": "Overfitting 與正則化（2.5～2.10）",
    "items": [
     {
      "at": "c3:4",
      "label": "過度擬合（Overfitting）",
      "html": "<p>模型在訓練資料表現很好，在新資料表現很差：把訓練資料的雜訊和細節也背起來，<strong>泛化能力差</strong>。</p>\n<p>改善：增加資料（含資料擴增）、降低模型複雜度、正則化（L1／L2、Dropout、Early Stopping、Batch Normalization）。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：就像只背考古題：考古題全對，換一份新題目就不會了。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：訓練準確率 99%、測試準確率只有 70%，差距很大 → Overfitting。</p>\n</div>"
     },
     {
      "at": "c3:5",
      "label": "L1 與 L2 正則化",
      "html": "<p>兩者都在 Loss 加上 Penalty，迫使模型使用較小的權重，強度由 \\(\\lambda\\) 控制：</p>\n$$L_{L1}=L+\\lambda\\sum_j|\\theta_j|,\\qquad L_{L2}=L+\\lambda\\sum_j\\theta_j^2$$\n<div class=\"table-wrap\"><table>\n<thead><tr><th></th><th>L1（Lasso）</th><th>L2（Ridge）</th></tr></thead>\n<tbody>\n<tr><td>Penalty</td><td>權重<strong>絕對值</strong>總和</td><td>權重<strong>平方</strong>總和</td></tr>\n<tr><td>效果</td><td>優先把不重要特徵的權重<strong>降為 0</strong></td><td>把<strong>所有權重一起變小</strong>，大權重罰更重</td></tr>\n<tr><td>結果</td><td>稀疏，有<strong>特徵選取</strong>效果</td><td>權重小而平滑，避免少數節點主導</td></tr>\n</tbody>\n</table></div>\n<p>共同注意：\\(\\lambda\\) 太大，權重被壓得過小，會 Underfitting。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：L1 像「用一個權重就扣一份錢」，不重要的乾脆不用（變 0）；L2 像「權重越大扣越多」，大家都變小但不會歸零。</p>\n<p><strong>🔢 例子</strong>：權重 (3, −0.1, 0)、λ = 0.01：L1 懲罰 = 0.01 × (3 + 0.1 + 0) = 0.031；L2 懲罰 = 0.01 × (9 + 0.01 + 0) = 0.0901。大權重 3 在 L2 被平方後懲罰特別重。</p>\n</div>"
     },
     {
      "at": "c3:6",
      "label": "Dropout",
      "html": "<p>Dropout 是<strong>正則化（Regularization）技術</strong>，用來防止 Overfitting。</p>\n<ol>\n<li>訓練時，每個 mini-batch <strong>隨機關閉</strong>某一層的部分節點（比例由 Dropout Rate 控制，例如 0.5）。</li>\n<li>前向與反向傳遞只經過開著的節點，也只更新它們的權重。</li>\n<li>下一個 mini-batch 恢復所有節點，再重新隨機關閉一批。</li>\n<li><strong>測試（推論）時不關閉，使用所有節點</strong>。</li>\n</ol>\n<p>為什麼有效：每次訓練的都是不同的子網路，模型<strong>不能依賴少數特定節點</strong>，被迫學到更可靠、更具代表性的特徵，泛化較好（效果類似許多子網路的集成 <span class=\"tag add\">補充</span>）。代價：收斂較慢，要搭配更多 epoch。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：每次練習隨機讓一半的隊員休息，整隊就不能只靠某幾個王牌。</p>\n<p><strong>🔢 例子</strong>：某層有 6 個節點、Dropout Rate 0.5 → 每個 mini-batch 隨機關掉 3 個，下一個 mini-batch 換另一批；測試時 6 個全開。</p>\n</div>"
     },
     {
      "at": "c3:7",
      "label": "Early Stopping",
      "html": "<p>每個 epoch 看 Validation loss，<strong>連續 P 個 epoch（patience）沒有進步就停止訓練</strong>，並<strong>取回 Validation loss 最低那一輪的權重</strong>。好處是不用事先決定 epoch 數、在 overfitting 之前停下。</p>\n<p>例：P = 3，Val loss 0.50 / 0.40 / 0.35 / 0.36 / 0.37 / 0.38 → 第 6 個 epoch 停，取回第 3 個 epoch 的權重。</p>"
     },
     {
      "at": "c3:8",
      "label": "Batch Normalization（BN）",
      "html": "<ul>\n<li>對每個 mini-batch <strong>計算 mean 與標準差並標準化</strong>，再用可學習的 \\(\\gamma\\)（縮放）、\\(\\beta\\)（平移）做 \\(y=\\gamma\\hat{x}+\\beta\\)。CNN 中每個 channel 各有一組。</li>\n<li>通常放在 Conv 與 Activation 之間，<strong>穩定每一層輸入的分布</strong>（緩解 Internal Covariate Shift）。</li>\n<li>效果：訓練更穩定、<strong>可以用較大的學習率、收斂較快</strong>，也有輕微的正則化效果。</li>\n<li>訓練時用當下 batch 的統計量；<strong>推論時改用訓練中以移動平均累積的 running mean／running STD</strong>（推論時 batch 可能只有一張）。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：先把每一批資料「拉回平均 0、標準差 1」，再讓模型自己學要不要放大或移動。</p>\n<p><strong>🔢 例子</strong>：一個 batch 為 (2, 4, 6, 8)：平均 5、標準差約 2.236 → 標準化 x̂ ≈ (−1.342, −0.447, 0.447, 1.342)；γ = 2、β = 1 → y ≈ (−1.683, 0.106, 1.894, 3.683)。</p>\n</div>"
     }
    ]
   },
   {
    "title": "資料擴增（2.11）",
    "items": [
     {
      "at": "c3:9",
      "label": "資料擴增（Data Augmentation）",
      "html": "<p>Overfitting 的原因之一是訓練資料不夠；資料擴增對訓練資料做變換，<strong>增加資料的多樣性</strong>，等於讓模型每次看到不同版本的圖片，減少 overfitting、提升泛化。</p>\n<p>基本方法：翻轉、亮度與對比、旋轉、縮放、裁切、扭曲。<strong>一般只對訓練資料做</strong>，通常在 Data Loader 搬資料時即時產生。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：同一張照片翻一翻、轉一轉、調亮一點，對模型來說就像多了好幾張新照片。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：1,000 張訓練圖，每張每個 epoch 隨機做翻轉＋旋轉＋亮度調整，模型每次看到的都是不同版本，相當於看過遠多於 1,000 張的變化。</p>\n</div>"
     },
     {
      "at": "c3:10",
      "label": "遮擋類：CutOut、Random Erasing、Hide-and-Seek、GridMask",
      "html": "<p>共同目的：遮住一部分，<strong>強迫模型用多個特徵判斷</strong>，不只盯著最明顯的地方。</p>\n<ul>\n<li><strong>CutOut</strong>：遮住一塊<strong>固定大小的正方形</strong>，填 0（黑色）。</li>\n<li><strong>Random Erasing</strong>：矩形的<strong>長寬比與面積都隨機</strong>，填<strong>隨機數值</strong>，比 CutOut 更多變化。</li>\n<li><strong>Hide-and-Seek</strong>：切成 S×S 網格，<strong>每格依機率獨立遮掉</strong>；主要區域被遮時會學次要區域，但可能一次遮太多或太少。</li>\n<li><strong>GridMask</strong>：<strong>規律、等間距</strong>的網格遮擋，平衡「過度保留」與「過度刪除」。</li>\n</ul>"
     },
     {
      "at": "c3:11",
      "label": "混合與組合類：MixUp、CutMix、Copy-Paste、Mosaic",
      "html": "<ul>\n<li><strong>MixUp</strong>：兩張圖<strong>整張線性混合</strong>，標籤也按比例混合。例：\\(\\lambda=0.7\\) → 標籤「狗 0.7、貓 0.3」。</li>\n<li><strong>CutMix</strong>：A 圖<strong>挖一塊換成 B 圖</strong>，標籤<strong>依面積比例</strong>混合。例：32×32 貼 16×16 → B 佔 0.25。</li>\n<li><strong>Copy-Paste</strong>：把物件<strong>連同 mask 貼到另一張圖</strong>，可同步更新 mask、bbox。</li>\n<li><strong>Mosaic</strong>：<strong>多張（常見 4 張）拼成一張</strong>，一張圖就看到不同背景、尺度、位置。</li>\n</ul>"
     },
     {
      "at": "c3:12",
      "label": "Adaptive Data Augmentation 與 Targeted Data Generation",
      "html": "<ul>\n<li><strong>Adaptive Data Augmentation</strong>：依訓練中的 <strong>loss／梯度回饋，動態調整擴增的種類與強度</strong>，讓樣本維持適當的挑戰性（擴增參數往讓 loss 變大的方向更新）。</li>\n<li><strong>Targeted Data Generation（TDG）</strong>：不是平均增加資料，而是<strong>找出模型容易誤判的子群（subgroup）</strong>，針對它生成標註正確的合成樣本，把資料花在模型的弱點上。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：Adaptive 是「模型覺得太簡單就加難度」；TDG 是「哪裡常錯就專門多練那裡」。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：模型在「夜間拍的貓」常判錯，TDG 就專門生成一批標註正確的夜間貓圖補進訓練資料。</p>\n</div>"
     }
    ]
   }
  ]
 },
 {
  "id": "c4",
  "ch": "c4",
  "title": "C4 進階影像視覺模型（Part 1）",
  "groups": [
   {
    "title": "先複習：一層卷積的三個數字（2.3）",
    "items": [
     {
      "at": "c4:1",
      "label": "參數量與運算量",
      "html": "<ul>\n<li><strong>參數量</strong> \\(=(k\\times k\\times C_{in}+1)\\times C_{out}\\)：只和 filter 大小、輸入／輸出通道數有關，<strong>和圖片大小無關</strong>（同一個 filter 掃全圖，權重共享）。</li>\n<li><strong>乘法次數</strong> \\(=H\\times W\\times C_{out}\\times(k\\times k\\times C_{in})\\)：輸出有幾個數字 × 每個數字要乘幾次，<strong>圖越大越多</strong>。</li>\n</ul>\n<p>例（講義）：12×12×3 輸入、128 個 5×5、p0 s1 → 輸出 8×8×128；參數 \\(76\\times128=9{,}728\\)；乘法 \\(8\\times8\\times128\\times75=614{,}400\\)。</p>\n<p>所以「參數少」和「運算少」是兩回事，這是 SqueezeNet 和 MobileNet 差別的關鍵。</p>"
     }
    ]
   },
   {
    "title": "VGGNet（2.3）",
    "items": [
     {
      "at": "c4:2",
      "label": "VGGNet 的設計與優缺點",
      "html": "<ul>\n<li>2014 年提出，ImageNet top-5 準確率 92.7%。VGG16 = 13 層 Conv ＋ 3 層 FC；VGG19 = 16 層 Conv ＋ 3 層 FC。</li>\n<li>「典型 CNN」的範本：<strong>全部用 3×3 卷積</strong>，多層 Conv 後接 Pooling，filter 數量逐漸增加，最後接 FC。</li>\n<li>優點：<strong>「深度」網路設計、規範的結構</strong>、準確率高。</li>\n<li>缺點：<strong>計算需求大、參數冗餘</strong>，VGG16 約 1.38 億參數，訓練很慢；參數大多在 FC 層（約 89%）。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：VGG 就是「一直疊 3×3 卷積、偶爾縮小圖」的規律積木，簡單但很重。</p>\n<p><strong>🔢 例子</strong>：VGG16 共 138,357,544 個參數，其中約 89% 在最後的 FC 層。</p>\n</div>"
     },
     {
      "at": "c4:3",
      "label": "VGG 全部用 3×3 的原因",
      "html": "<p>兩層 3×3 疊起來看到的範圍（感受野）等於一個 5×5，三層等於 7×7，但權重比較少（18 對 25、27 對 49），而且每層後面都有 ReLU，<strong>多了幾次非線性</strong>。<span class=\"tag add\">補充</span></p>"
     }
    ]
   },
   {
    "title": "梯度消失與梯度爆炸、ResNet（2.5）",
    "items": [
     {
      "at": "c4:4",
      "label": "梯度消失與梯度爆炸",
      "html": "<p>反向傳播時，N 層網路要把 N 個導數<strong>連乘</strong>（連鎖律）。</p>\n<ul>\n<li>每層導數小於 1 → 越往前乘越小，<strong>指數消失</strong>，前面的層幾乎不更新 → 梯度消失。例：每層 0.5，20 層 → \\(0.5^{20}\\approx10^{-6}\\)。</li>\n<li>每層導數大於 1 → <strong>指數成長</strong>，更新一次就跳太遠 → 梯度爆炸。例：每層 1.5，20 層 → 約 3,325。</li>\n</ul>\n<p>結果：網路很深時反而更難訓練。改善方法：ReLU（C2）、Batch Normalization（C3）、ResNet 的捷徑連接、DenseNet 的串接。</p>"
     },
     {
      "at": "c4:5",
      "label": "ResNet 與殘差連接",
      "html": "<p><strong>問題</strong>：一般 CNN 很深時效能反而下降（例如 50 層比 20 層還差），而且<strong>不是過擬合</strong>，是難以優化，原因之一是梯度消失／爆炸。</p>\n<p><strong>做法</strong>：殘差連接（Residual／Skip Connection）把前面的輸入直接加到後面的輸出：</p>\n$$H(x)=F(x)+x$$\n<ul>\n<li>堆疊的層只需學<strong>殘差</strong> \\(F(x)=H(x)-x\\)（小修正量），比從頭學整個 \\(H(x)\\) 容易。多出來的層若用不到，只要 \\(F(x)\\to0\\) 就等於「什麼都不做」（恆等映射）。</li>\n<li>反向傳播時梯度可以經由捷徑<strong>直接傳回前面的層</strong>（導數多了一個「+1」），緩解梯度消失。</li>\n<li>講義比喻：傳統網路要學生每次從空白紙重畫；ResNet 先給原圖，只改需要改的地方。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：與其每層從零畫一張新圖，不如拿上一層的圖，只畫「要修改的地方」。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：某一層的輸入 x = 5、理想輸出 H(x) = 5.2：一般網路要學出整個 5.2；ResNet 只要學 F(x) = 0.2。若這層沒用，F(x) = 0，輸出就直接等於輸入 5。</p>\n</div>"
     },
     {
      "at": "c4:6",
      "label": "ResNet 的優缺點",
      "html": "<ul>\n<li>優點：能有效訓練<strong>深層網路</strong>（18～152 層，甚至 1202 層）、降低優化難度加快收斂、ImageNet 表現優於前代、廣泛當作 backbone（C5 最常用 ResNet-50）。使用 GAP，只需少量甚至不需要 FC 層。</li>\n<li>缺點：運算量與記憶體需求大，不利部署在行動裝置；許多 block 學到的殘差很小，<strong>參數使用效率不佳</strong>（DenseNet 的動機）。</li>\n</ul>"
     }
    ]
   },
   {
    "title": "Inception Net（2.4）",
    "items": [
     {
      "at": "c4:7",
      "label": "Inception 的核心想法",
      "html": "<p>設計 CNN 時 filter size 最難選：小 kernel 擅長捕捉細節，大 kernel 擅長捕捉大範圍特徵。Inception 的想法是<strong>不必選</strong>：</p>\n<ul>\n<li>Inception module 在同一層<strong>並行使用 1×1、3×3、5×5 卷積與 max pooling</strong>，再把結果在通道方向<strong>串接（concatenate）</strong>，讓網路自己學要用哪個。</li>\n<li>不同 kernel 大小對應不同感受野，可同時擷取<strong>多尺度特徵</strong>。</li>\n<li>所有分支都用 same padding、stride 1，輸出寬高相同才能串接。</li>\n<li>Inception V1 又叫 GoogLeNet（Google，2014 年 ILSVRC 分類冠軍）。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：不知道用多大的放大鏡好，就 1×1、3×3、5×5 和 pooling 一起用，結果疊在一起，讓網路自己挑。</p>\n<p><strong>🔢 例子</strong>：Inception 3a：輸入 28×28×192，四個分支各輸出 64、128、32、32 個通道，串接後是 28×28×(64 + 128 + 32 + 32) = 28×28×256。</p>\n</div>"
     },
     {
      "at": "c4:8",
      "label": "1×1 卷積（瓶頸層 Bottleneck Layer）",
      "html": "<p>1×1 卷積不看鄰居（寬高不變），只在每個像素位置把所有通道加權相加，用來<strong>增減通道數</strong>。在昂貴的 3×3、5×5 卷積前先用它把通道壓少，就是瓶頸層，可以<strong>大幅降低運算量</strong>，只要壓縮比例合理，對準確率影響不大。</p>\n<p>講義例：28×28×192 → 5×5 → 32 通道，直接做約 <strong>120M</strong> 次乘法；先 1×1 壓到 16（2.4M）再 5×5（10M），合計約 <strong>12.4M，約 1/10</strong>。</p>"
     },
     {
      "at": "c4:9",
      "label": "輔助分類器與 Inception 的優缺點",
      "html": "<ul>\n<li>輔助分類器接在網路中間，Total Loss = Main Loss ＋ \\(w_1\\)×Aux Loss1 ＋ \\(w_2\\)×Aux Loss2，讓深層網路<strong>仍可訓練</strong>；<strong>只在訓練時使用，推論時移除</strong>。</li>\n<li>優點：多尺度特徵擷取、用 1×1 卷積高效利用運算資源、深層仍可訓練。</li>\n<li>缺點：結構複雜、難移植到資源有限的設備、參數與架構選擇複雜。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：在網路中間加幾個「小考」，讓前面的層也能直接收到錯誤訊號；正式考試（推論）時就拿掉。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：權重設 0.3：Main Loss 1.0、Aux Loss1 0.8、Aux Loss2 0.9 → Total = 1.0 + 0.3 × 0.8 + 0.3 × 0.9 = 1.51。</p>\n</div>"
     }
    ]
   },
   {
    "title": "Global Average Pooling（2.6）",
    "items": [
     {
      "at": "c4:10",
      "label": "Global Average Pooling（GAP）",
      "html": "<p>GAP 把<strong>每張特徵圖取平均成一個數</strong>：7×7×512 → 1×1×512，用來取代 Flatten ＋ 大型 FC 層。</p>\n<ul>\n<li><strong>大幅減少參數</strong>：GAP 本身沒有可學習參數。例：7×7×512 展平 25,088 維接 FC 4096 要 102,764,544 個參數；GAP 後 512 維接 1000 類只要 513,000。</li>\n<li><strong>降低過擬合、增強泛化</strong>：參數少、複雜度低，等於一種 Regularization。</li>\n<li><strong>對輸入尺寸更靈活</strong>：FC 要求固定長度，GAP 不論特徵圖 7×7 還是 10×10 都輸出同樣長度。</li>\n</ul>\n<p>缺點：<strong>丟失空間位置資訊</strong>（只知道特徵強度、不知道在哪），不適合直接用在物件偵測、語意分割；小物體的訊號會被大片背景稀釋（有時改用 Global Max Pooling）。</p>"
     }
    ]
   },
   {
    "title": "訓練效率 vs 計算成本（2.7）",
    "items": [
     {
      "at": "c4:11",
      "label": "計算成本與訓練效率",
      "html": "<ul>\n<li><strong>計算成本</strong>：完成一次運算（例如一個 batch 的前向＋反向傳播）要花多少資源。</li>\n<li><strong>訓練效率</strong>：需要多少訓練步數（或資料量）才能達到目標性能。</li>\n<li>總訓練成本 ≈ 計算成本 × 所需步數。</li>\n</ul>\n<p>直覺：通道數（寬度）或解析度加倍 → 運算量 ×4；層數（深度）加倍 → ×2。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：計算成本是「每一步多貴」，訓練效率是「要走幾步」，兩個相乘才是總花費。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：模型 A 每步 1 單位、要 1,000 步 → 1,000；模型 B 每步 2 單位、只要 400 步 → 800。B 每步較貴，總成本反而較低。</p>\n</div>"
     }
    ]
   },
   {
    "title": "SqueezeNet（2.8）",
    "items": [
     {
      "at": "c4:12",
      "label": "SqueezeNet 的目標與設計策略",
      "html": "<p>目標：<strong>維持 AlexNet 等級的準確率，大幅縮小模型</strong>（參數約 AlexNet 的 1/50，壓縮後可小於 0.5MB）。小模型方便分散式訓練、遠端更新（例如自駕車）、部署在嵌入式系統。</p>\n<ol>\n<li>把部分 3×3 filter <strong>換成 1×1</strong>，每個 filter 參數變 1/9。</li>\n<li><strong>減少輸入到 3×3 filter 的通道數</strong>。</li>\n<li><strong>延後下採樣</strong>，讓卷積在較大的特徵圖上運算，維持準確率。</li>\n</ol>\n<p>策略一、二減少參數（靠 Fire module 實現），策略三在參數有限下保持準確率。另外移除龐大的 FC，最後用 1×1 卷積輸出 1000 通道再接 GAP。</p>"
     },
     {
      "at": "c4:13",
      "label": "Fire module 與 SqueezeNet 的缺點",
      "html": "<p>Fire module = <strong>squeeze layer（只有 1×1）→ expand layer（1×1 與 3×3 並行）</strong>。先用少量 1×1 把通道壓少，再展開；squeeze 的 filter 數約為 expand 的 1/8。</p>\n<p>例（fire2）：輸入 96 通道、\\(s_{1\\times1}=16\\)、\\(e_{1\\times1}=e_{3\\times3}=64\\) → 11,920 個參數；直接用 3×3 做 96 → 128 要 110,720，約多 9 倍。</p>\n<p>缺點：準確率只有 AlexNet 水準，低於 VGG、ResNet；<strong>參數少不等於運算少</strong>，延後下採樣使運算量甚至高於 AlexNet。</p>"
     }
    ]
   },
   {
    "title": "MobileNet（2.9）",
    "items": [
     {
      "at": "c4:14",
      "label": "Depthwise Separable Convolution",
      "html": "<p>MobileNet（2017）目標是讓 CNN 能在<strong>手機、嵌入式裝置上即時執行</strong>。它把一般卷積拆成兩步：</p>\n<ol>\n<li><strong>Depthwise</strong>：每個通道各自用一個 k×k×1 的 kernel，只看空間、不混通道。</li>\n<li><strong>Pointwise</strong>：用 1×1 卷積把通道做線性組合，只混通道。</li>\n</ol>\n<p>一般卷積一個 filter 同時做「看空間」和「混通道」兩件事，拆開後乘法少很多。講義例：12×12×3、5×5、輸出 128 通道，一般卷積 614,400 次 vs 4,800 ＋ 24,576 = 29,376 次，約 <strong>1/20</strong>；3×3 kernel 時約省 8～9 倍。</p>"
     },
     {
      "at": "c4:15",
      "label": "MobileNet 的超參數 α、ρ",
      "html": "<ul>\n<li><strong>Width Multiplier α</strong>（0～1）：每層通道數都乘 α；運算量與參數量約變 <strong>α² 倍</strong>（輸入、輸出通道各乘一次）。</li>\n<li><strong>Resolution Multiplier ρ</strong>：縮小輸入解析度（224、192、160、128）；運算量約變 <strong>ρ² 倍，參數量不變</strong>（參數和圖片大小無關）。</li>\n</ul>\n<p>例：α = 0.5 → 約 0.25 倍；解析度 224 → 160 → 運算量約 0.51 倍。</p>"
     },
     {
      "at": "c4:16",
      "label": "MobileNet 的優缺點",
      "html": "<ul>\n<li>優點：約 420 萬參數（VGG16 的 1/32）、運算量約 VGG16 的 1/27、ImageNet 準確率接近 VGG16、可用 α、ρ 靈活調整。</li>\n<li>缺點：準確率低於 ResNet，α 或解析度太小時下降明顯；運算量減少不一定等比例變快（depthwise 在 GPU 上硬體利用率差）；沒有捷徑連接，難以加深（MobileNetV2 改進）。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：MobileNet 是「省電模式」的 CNN：犧牲一點準確率，換手機也跑得動。</p>\n<p><strong>🔢 例子</strong>：約 420 萬個參數，VGG16 約 1.38 億，差約 32 倍。</p>\n</div>"
     }
    ]
   },
   {
    "title": "綜合比較",
    "items": [
     {
      "at": "c4:17",
      "label": "各模型要解決的問題",
      "html": "<div class=\"table-wrap\"><table>\n<thead><tr><th>模型</th><th>要解決的問題</th><th>關鍵做法</th></tr></thead>\n<tbody>\n<tr><td>VGGNet</td><td>怎麼把網路加深、提升準確率</td><td>規整地疊多層 3×3 ＋ Pooling</td></tr>\n<tr><td>Inception</td><td>filter 大小難選、運算量大</td><td>多種 filter 並行再串接；1×1 瓶頸層</td></tr>\n<tr><td>ResNet</td><td>太深反而變差、梯度消失</td><td>殘差連接 \\(H(x)=F(x)+x\\)</td></tr>\n<tr><td>GAP</td><td>Flatten ＋ FC 參數太多、易過擬合</td><td>每張特徵圖取平均</td></tr>\n<tr><td>SqueezeNet</td><td>模型太大（參數多）</td><td>Fire module（squeeze ＋ expand）</td></tr>\n<tr><td>MobileNet</td><td>運算太多，手機跑不動</td><td>Depthwise Separable ＋ α、ρ</td></tr>\n<tr><td>DenseNet（C4-2）</td><td>ResNet 參數效率不佳</td><td>Dense Block 通道串接</td></tr>\n</tbody>\n</table></div>"
     }
    ]
   }
  ]
 },
 {
  "id": "c4-2",
  "ch": "c4",
  "title": "C4-2 進階影像視覺模型（Part 2）：DenseNet",
  "groups": [
   {
    "title": "動機：從 ResNet 到 DenseNet（2.1～2.3）",
    "items": [
     {
      "at": "c4-2:1",
      "label": "DenseNet",
      "html": "<p>DenseNet（Densely Connected Convolutional Networks），2016 年提出，獲 CVPR 2017 最佳論文獎。在 ImageNet 上能以<strong>較少的參數量，達到與 ResNet 相近的準確率</strong>。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：DenseNet 是「用更少的參數做到跟 ResNet 差不多準」的網路。</p>\n<p><strong>🔢 例子</strong>：DenseNet-121 約 8.0M 個參數，ResNet-50 約 25.6M，準確率相近。</p>\n</div>"
     },
     {
      "at": "c4-2:2",
      "label": "ResNet 的限制與 DenseNet 的改進",
      "html": "<p>ResNet 用<strong>逐元素相加</strong> \\(y=F(x)+x\\)，能緩解梯度消失，但有兩個限制：</p>\n<ol>\n<li>以相加合併特徵，<strong>前面層的特徵和新特徵混在一起</strong>，後面的層無法分別取用。</li>\n<li>許多層貢獻很小，卻各自擁有一組參數，<strong>參數使用效率不高</strong>。</li>\n</ol>\n<p>DenseNet 改用<strong>通道串接（concatenation）</strong>，讓每一層都能直接取用前面所有層的特徵圖（論文稱為「集體知識」），<strong>特徵可以重複利用</strong>，每層只需學少量新特徵。</p>\n<p>例：\\(x_0=(1,2)\\)、新特徵 \\(F=(3,-1)\\)。相加 → \\((4,1)\\)，分不出原本是什麼；串接 → \\((1,2,3,-1)\\)，全部保留。<span class=\"tag add\">補充</span></p>"
     }
    ]
   },
   {
    "title": "Dense Block 與組成層（2.4～2.5）",
    "items": [
     {
      "at": "c4-2:3",
      "label": "Dense Block 與增長率 k",
      "html": "<ul>\n<li>同一個 Dense Block 中，<strong>每一層都接收前面所有層的特徵圖</strong>作為輸入（通道串接）。</li>\n<li>每一層只輸出 \\(k\\) 個新的特徵圖，\\(k\\) 叫<strong>增長率</strong>，所以每層可以很「窄」。</li>\n<li>同一個 Block 內特徵圖<strong>長寬不變</strong>，串接才能進行。</li>\n<li>每層的輸出直接連到後面所有層，梯度也能走捷徑傳回淺層。</li>\n</ul>\n$$C^{(L)}_{in}=k_0+k\\,(L-1),\\qquad C_{\\text{block out}}=k_0+k\\,L$$\n<p>例：\\(k_0=64\\)、\\(k=32\\)、6 層 → 各層輸入 64、96、128、160、192、224，區塊輸出 \\(64+6\\times32=256\\)。</p>"
     },
     {
      "at": "c4-2:4",
      "label": "Dense Block 組成層的順序",
      "html": "<p><strong>BN → ReLU → 3×3 Conv</strong>，輸出 \\(k\\) 個特徵圖。這種「先正規化與激活，再卷積」的順序叫 <strong>pre-activation</strong>，和常見的 Conv → BN → ReLU 不同。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：先把資料整理好（BN）、篩掉負的（ReLU），再做卷積。</p>\n</div>"
     }
    ]
   },
   {
    "title": "Bottleneck、過渡層、DenseNet-BC（2.6～2.7）",
    "items": [
     {
      "at": "c4-2:5",
      "label": "DenseNet-B 的 Bottleneck Layer",
      "html": "<p>串接讓輸入通道越來越多，3×3 卷積越來越貴。所以在 3×3 前先加 <strong>BN → ReLU → 1×1 Conv</strong>，把通道壓到 \\(4k\\) 再做 3×3，<strong>降低計算量與參數</strong>（DenseNet-121 從約 10.9M 降到約 8.0M）。加了 bottleneck 的版本叫 <strong>DenseNet-B</strong>。</p>\n<p>和 Inception 的瓶頸層是同一個想法：先用 1×1 壓通道，再做昂貴的卷積。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：輸入通道太多時，先用 1×1 卷積「壓縮」成少一點的通道，再做比較貴的 3×3 卷積。</p>\n<p><strong>🔢 例子</strong>：輸入 992 個通道、k = 32：直接 3×3 要 992 × 9 × 32 = 285,696 個權重；先 1×1 壓到 4k = 128（992 × 128 = 126,976）再 3×3（128 × 9 × 32 = 36,864），合計 163,840，約 0.57 倍。</p>\n</div>"
     },
     {
      "at": "c4-2:6",
      "label": "過渡層（Transition Layer）與 DenseNet-BC",
      "html": "<ul>\n<li>Dense Block 內長寬不能變，所以<strong>降採樣要在區塊之間</strong>由過渡層負責。</li>\n<li>組成：<strong>BN → 1×1 Conv → 2×2 Average Pooling</strong>。</li>\n<li>Average Pooling：<strong>長寬減半</strong>；1×1 Conv：用<strong>壓縮因子 θ</strong>（0 &lt; θ ≤ 1，論文用 0.5）<strong>減少通道數</strong>，避免通道無限增長。</li>\n<li>例：56×56×256 → 過渡層（θ = 0.5）→ 28×28×128。</li>\n<li>同時使用 bottleneck（B）和壓縮（C）的版本叫 <strong>DenseNet-BC</strong>。</li>\n</ul>"
     }
    ]
   },
   {
    "title": "效能與優缺點（2.8～2.9）",
    "items": [
     {
      "at": "c4-2:7",
      "label": "DenseNet 省參數的原因",
      "html": "<ul>\n<li><strong>特徵重用</strong>：每層都能直接用前面所有層的特徵，不必重複學相似的特徵，因此每層可以很窄。</li>\n<li><strong>增長率 k 限制每層輸出</strong>：ResNet 為了相加，輸出通道必須和輸入相同，各層較寬；DenseNet 每層只新增 \\(k\\)（ImageNet 上 \\(k=32\\)）個特徵圖。例：輸入 256 通道的一層 3×3，ResNet 輸出 256 要 589,824 個權重，DenseNet 輸出 32 只要 73,728，約 1/8。</li>\n<li>DenseNet-BC 再用 bottleneck 和過渡層壓縮通道。</li>\n</ul>\n<p>結果：在相近的錯誤率下，DenseNet 需要的參數量與計算量都比 ResNet 少（DenseNet-121 約 8.0M，ResNet-50 約 25.6M）。</p>"
     },
     {
      "at": "c4-2:8",
      "label": "DenseNet 的優缺點",
      "html": "<ul>\n<li>優點：<strong>緩解梯度消失、促進特徵重用、參數量較少</strong>。</li>\n<li>缺點：<strong>記憶體需求高</strong>（要保存同一區塊內所有先前層的輸出）；<strong>實際執行速度不一定較快</strong>（FLOPs 較少，但大量串接與記憶體存取會拖慢訓練與推論）。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：每一層都要記得前面所有層的輸出，就像開會時每個人的發言都要留著，桌上的資料會越堆越多。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：6 層的 Dense Block（k₀ = 64、k = 32），最後一層要同時讀 224 個通道的特徵圖，前面每一層的輸出都得留在記憶體裡。</p>\n</div>"
     },
     {
      "at": "c4-2:9",
      "label": "ResNet 與 DenseNet 的比較",
      "html": "<div class=\"table-wrap\"><table>\n<thead><tr><th></th><th>ResNet</th><th>DenseNet</th></tr></thead>\n<tbody>\n<tr><td>合併方式</td><td>逐元素<strong>相加</strong> \\(F(x)+x\\)</td><td>通道<strong>串接</strong> \\([x_0,x_1,\\dots]\\)</td></tr>\n<tr><td>形狀要求</td><td>輸入輸出形狀完全相同</td><td>只要長寬相同，通道可不同</td></tr>\n<tr><td>連接</td><td>每個 block 一條捷徑</td><td>每層連到後面所有層（L 層有 \\(L(L+1)/2\\) 條）</td></tr>\n<tr><td>每層寬度</td><td>寬（要承載全部資訊）</td><td>窄（只新增 k 個）</td></tr>\n<tr><td>共同點</td><td colspan=\"2\">梯度都能走捷徑傳回淺層，緩解梯度消失</td></tr>\n</tbody>\n</table></div>"
     }
    ]
   }
  ]
 },
 {
  "id": "c5",
  "ch": "c5",
  "title": "C5 遷移學習與微調",
  "groups": [
   {
    "title": "遷移學習與預訓練模型（2.1～2.2）",
    "items": [
     {
      "at": "c5:1",
      "label": "遷移學習（Transfer Learning）",
      "html": "<p>從頭訓練 CNN 需要<strong>大量標註資料、強大運算資源、足夠訓練時間</strong>，多數實際任務只有幾百到幾千張影像，很難滿足。</p>\n<p>遷移學習借用在大型資料集（例如 ImageNet，約 120 萬張、1000 類）上訓練好的<strong>預訓練模型（Pretrained Model）</strong>。它的卷積層學到許多<strong>通用特徵</strong>（淺層的邊緣、色塊、紋理），也適用於新任務，所以能<strong>以較少的資料和較短的訓練時間</strong>取得好表現。兩種用法：特徵提取、微調。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：就像學過騎腳踏車的人學機車比較快，模型在 ImageNet 學會的「看邊緣、看紋理」可以直接拿來用。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：要辨識 10 種水果病害、只有 500 張照片：從頭訓練很難學好；拿 ImageNet 預訓練的 ResNet-50 來改，就能用這 500 張得到不錯的結果。</p>\n</div>"
     }
    ]
   },
   {
    "title": "特徵提取與微調（2.3～2.5）",
    "items": [
     {
      "at": "c5:2",
      "label": "特徵提取（Feature Extraction）",
      "html": "<p>把預訓練網路分成<strong>卷積基底</strong>（擷取特徵）和<strong>分類層</strong>（對應原資料集的類別）：</p>\n<ol>\n<li><strong>凍結（freeze）卷積基底</strong>，訓練時權重不更新。</li>\n<li>移除原本的分類層，<strong>換成新的分類層</strong>，輸出數量 = 新資料集的類別數。</li>\n<li>在新資料上訓練，<strong>只有新分類層的權重會更新</strong>。</li>\n</ol>\n<p>優點：訓練快、需要的資料少、不會破壞預訓練權重。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：把預訓練模型當成「現成的特徵擷取器」，只換最後的分類頭、只訓練分類頭。</p>\n<p><strong>🔢 例子</strong>：ResNet-50 換成 10 類的新分類層：2,048 × 10 + 10 = 20,490 個參數要訓練，其餘約 2,350 萬個全部凍結。</p>\n</div>"
     },
     {
      "at": "c5:3",
      "label": "微調（Fine-tuning）",
      "html": "<p>微調是在特徵提取之後，再<strong>解凍部分或全部預訓練層（通常是較深的層）</strong>，以<strong>很小的學習率</strong>再訓練幾個 epoch，讓特徵更貼近新資料，準確率通常更高。</p>\n<p>CNN 的<strong>淺層學到通用特徵</strong>（邊緣、紋理），換任務也用得上；<strong>深層學到與原資料集相關的細節</strong>，才需要針對新資料調整。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：淺層看的是邊緣、紋理這種到哪都通用的東西，不用改；深層看的是「狗耳朵」這種跟原任務有關的東西，才需要調整。</p>\n<p><strong>🔢 例子</strong>：Last-k 取 k = 1：只解凍 ResNet-50 的最後一個 block，加上新分類層，可訓練參數 14,985,226 個（約 63.7%）。</p>\n</div>"
     },
     {
      "at": "c5:4",
      "label": "先凍結再解凍的原因",
      "html": "<p>因為新分類層是<strong>隨機初始化</strong>的，一開始幾乎亂猜，Loss 很大、<strong>梯度也很大</strong>；若整個模型一起訓練，大梯度會流進預訓練層，<strong>把學好的特徵破壞掉</strong>。</p>\n<ol>\n<li><strong>先凍結、只訓練新分類層</strong>：讓它先學會用現有特徵分類，Loss 降下來、梯度穩定。</li>\n<li><strong>再解凍後面幾層、用很小的學習率</strong>（比初始訓練小一到兩個數量級）：輕輕調整深層。</li>\n</ol>\n<p>其他注意：小資料集時讓 <strong>BN 沿用預訓練的統計量</strong>（running mean／std），避免小 batch 估得不準打亂特徵。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：新來的分類層一開始在亂猜，誤差很大；這時讓整個模型一起改，等於讓新手亂改老手的筆記。先讓新手跟上，再讓老手小幅修正。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：初始學習率 0.001 訓練新分類層，解凍後改用 0.00001～0.0001（小一到兩個數量級）微調深層。</p>\n</div>"
     }
    ]
   },
   {
    "title": "CV 常見的微調方式（2.6～2.13）",
    "items": [
     {
      "at": "c5:5",
      "label": "Full Fine-tuning",
      "html": "<p><strong>所有參數都微調</strong>。優點：適應能力最大，<strong>資料夠多時通常效果最好</strong>，domain 差異大時也能調整。缺點：<strong>計算成本與 GPU 記憶體需求高；資料少時容易 overfitting</strong>。實務建議：先訓練新 head，再解凍全部，用很小的學習率。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：全部參數都重新調整，最有彈性，但也最貴、最容易背答案。</p>\n<p><strong>🔢 例子</strong>：ResNet-50 加 10 類：Full Fine-tuning 要訓練 23,528,522 個參數，記憶體約 376.5 MB；特徵提取只要約 94.4 MB。</p>\n</div>"
     },
     {
      "at": "c5:6",
      "label": "Partial／Selective 與 Last-k Fine-tuning",
      "html": "<p><strong>Partial／Selective</strong>：只更新部分參數，例如依位置只解凍最後幾層，或依類型只更新 BN、bias。優點：成本比 Full 低、較不易 overfitting、保留通用特徵；缺點：要決定調哪些層，domain gap 大時凍太多會限制模型。</p>\n<p><strong>Last-k</strong>：只解凍<strong>最後 k 個 layer／block</strong>。假設越靠近輸入越通用、越靠近輸出越 task-specific。</p>\n<ul>\n<li>新資料<strong>少</strong> → k 小（例如 1～2）；資料<strong>多</strong> → k 大。</li>\n<li>和原資料<strong>相似</strong> → k 小；<strong>差異大</strong> → k 大。</li>\n</ul>"
     },
     {
      "at": "c5:7",
      "label": "PEFT",
      "html": "<p>Parameter-Efficient Fine-tuning：<strong>凍結大部分預訓練模型，只訓練非常少量的參數</strong>，常見方法有 LoRA、Adapter、VPT，主要用於 ViT、CLIP 等大型 Transformer。</p>\n<p>優點：可訓練參數極少、GPU 記憶體較省、<strong>多個任務共用同一個 backbone</strong>，每個任務只存小模組。缺點：適應能力可能受限；Adapter、VPT 會增加推論成本（LoRA 不會）。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：大模型本體不動，每個任務只加一個小外掛，換任務就換外掛。</p>\n<p><strong>🔢 例子</strong>：ViT-B 做 10 個任務：每個任務都存一份 Full Fine-tuning 的模型約 860M 個參數；用 PEFT 共用 backbone、每個任務只存小模組，總共約 91.9M。</p>\n</div>"
     },
     {
      "at": "c5:8",
      "label": "LoRA",
      "html": "$$h=W_0x+BAx$$\n<ul>\n<li><strong>凍結預訓練權重 \\(W_0\\)</strong>，只訓練兩個<strong>低秩</strong>小矩陣 \\(B\\)（\\(d\\times r\\)）、\\(A\\)（\\(r\\times k\\)），rank \\(r\\) 遠小於 \\(d,k\\)。</li>\n<li>初始化 \\(B=0\\)，所以一開始 \\(BA=0\\)，模型和預訓練模型完全相同。</li>\n<li>例：768×768 的層有 589,824 個參數；\\(r=8\\) 時 LoRA 只要 \\(2\\times768\\times8=12{,}288\\) 個，約 2%。</li>\n<li>訓練完可把 \\(BA\\) <strong>合併回 \\(W_0\\)</strong>（\\(W=W_0+BA\\)），推論只算一次，<strong>不增加計算量</strong>。</li>\n<li>限制：r 太小學不夠、太大失去省參數的優勢；插入哪些層會影響效果。</li>\n</ul>"
     },
     {
      "at": "c5:9",
      "label": "Regularized Fine-tuning 與 L2-SP",
      "html": "<p><strong>Regularized Fine-tuning</strong>：參數可以動，但<strong>不要離預訓練模型太遠</strong>，降低 overfitting、保留預訓練知識；但來源與目標差太多時可能反而有害，成本也不比 Full 低。</p>\n<p><strong>L2-SP</strong>：在 Loss 加上 \\(\\frac{\\alpha}{2}\\lVert w-w^0\\rVert^2\\)，把權重<strong>拉向預訓練值 \\(w^0\\)</strong>；一般 L2 是 \\(\\frac{\\alpha}{2}\\lVert w\\rVert^2\\)，把權重<strong>拉向 0</strong>。新的分類 head 沒有 \\(w^0\\)，用一般 L2。小資料集上更穩定，但所有參數仍需訓練。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：一般 L2 是用橡皮筋把權重綁在「0」；L2-SP 是把橡皮筋綁在「預訓練的權重」上，可以動，但被往原本的位置拉回去。α 越大，橡皮筋越緊。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：某兩個權重的預訓練值 w⁰ = (2, 1)，只看新資料時最好的權重是 w* = (3, 3)，α = 1。L2-SP 的結果落在兩者中間：((3 + 1 × 2) ÷ 2, (3 + 1 × 1) ÷ 2) = (2.5, 2)，權重往預訓練值靠。一般 L2 是往 0 拉：(3 ÷ 2, 3 ÷ 2) = (1.5, 1.5)，連原本學好的知識也一起被壓小。</p>\n</div>"
     }
    ]
   }
  ]
 },
 {
  "id": "c6",
  "ch": "c6",
  "title": "C6 物件偵測（Part 1）",
  "groups": [
   {
    "title": "物件偵測是什麼（2.1～2.2）",
    "items": [
     {
      "at": "c6:1",
      "label": "物件偵測與影像分類的差異",
      "html": "<p>影像分類是對<strong>整張影像</strong>給一個類別；物件偵測要對影像中的<strong>每個物件</strong>分別處理，同時做兩件事：<strong>定位（Localization）</strong>：找出物體位置；<strong>物件分類</strong>：判斷該區域是什麼。偵測器對每個偵測到的物件輸出<strong>邊界框、類別標籤與信心分數</strong>。</p>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong>：分類只回答「這張照片有沒有狗」；偵測要回答「狗在哪裡、有幾隻」。</p>\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：一張有 2 隻狗、1 隻貓的照片，分類輸出 1 個標籤；偵測輸出 3 組（框, 類別, 信心），例如（[40,40,140,140], 狗, 0.95）。</p>\n</div>"
     },
     {
      "at": "c6:2",
      "label": "Two-Stage 與 One-Stage 偵測器",
      "html": "<ul>\n<li><strong>Two-Stage（兩階段）</strong>：先產生<strong>候選區域（region proposals）</strong>，再對各區域分類與邊界框修正。例：R-CNN、Fast R-CNN、Faster R-CNN。</li>\n<li><strong>One-Stage（單階段，Single-Shot）</strong>：<strong>單次前向傳遞</strong>直接預測邊界框與類別，<strong>速度較快</strong>。例：SSD、YOLO、RetinaNet、EfficientDet。</li>\n</ul>"
     }
    ]
   },
   {
    "title": "IoU 與 NMS（2.3～2.4）",
    "items": [
     {
      "at": "c6:3",
      "label": "IoU（Intersection over Union）",
      "html": "<p>IoU（Intersection over Union）= 兩框<strong>交集面積 ÷ 聯集面積</strong>，考慮重疊部分與邊界框大小的比率，<strong>IoU 越高，邊界框越好</strong>。只看「覆蓋了真實框幾成」會被很大的框騙：大框也能覆蓋 90%，但聯集很大，IoU 很低。</p>\n<p>兩個用途：</p>\n<ol>\n<li><strong>NMS</strong>：比較<strong>預測框與預測框</strong>，去除重複的框。</li>\n<li><strong>評估</strong>：比較<strong>預測框與真實框</strong>，判定預測是否正確（TP／FP）。</li>\n</ol>\n<p>例 <span class=\"tag add\">補充</span>：真實框 100×100，紅框 90×100 在裡面 → IoU 0.9；紅框 300×300 也蓋住 90% → IoU = 9,000 ÷ 91,000 ≈ 0.099。</p>"
     },
     {
      "at": "c6:4",
      "label": "NMS（Non-Maximum Suppression）",
      "html": "<p>目的：模型常對同一物件輸出多個重疊的框，NMS <strong>去除重複偵測，每個物件只保留一個框</strong>（每個類別分開進行）。</p>\n<ol>\n<li>所有預測框放入候選清單。</li>\n<li>選出<strong>信心分數最高</strong>的框，移到保留清單。</li>\n<li>計算候選清單中其餘框與這個框的 IoU。</li>\n<li><strong>IoU 超過門檻（常用約 0.5）</strong>的框視為重複，從候選清單移除。</li>\n<li>重複 2～4，直到候選清單清空。</li>\n</ol>\n<p>注意：這裡的 IoU 是<strong>預測框之間</strong>的比較，<strong>不需要真實框</strong>。</p>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：A 0.95、B 0.85（和 A 的 IoU 0.747）、C 0.80、D 0.70（和 C 的 IoU 0.653）、E 0.60（和 A 的 IoU 0.143），門檻 0.5 → 保留 A、C、E。</p>\n</div>"
     }
    ]
   },
   {
    "title": "評估：TP／FP／FN、Precision／Recall、mAP（2.5～2.7）",
    "items": [
     {
      "at": "c6:5",
      "label": "TP、FP、FN（沒有 TN）",
      "html": "<p>每個類別分開，預測框依<strong>信心分數由高到低</strong>逐一配對：</p>\n<ul>\n<li><strong>TP</strong>：與同類別真實框的 <strong>IoU ≥ 門檻（常用 0.5）</strong>，且該真實框<strong>尚未被配對</strong>。</li>\n<li><strong>FP</strong>：IoU 未達門檻、<strong>重複框</strong>到同一物件，或類別錯誤。</li>\n<li><strong>FN</strong>：沒有被任何預測框配對到的真實框。</li>\n</ul>\n<p><strong>沒有 TN</strong>：影像中「沒有物件、也沒被框」的區域無限多，無法計數。</p>\n<p>例（講義）：兩隻狗 A、B；P1（0.95，IoU_A 0.80）TP；P2（0.85，IoU_A 0.70，A 已配對）FP；P3（0.60，IoU_B 0.40）FP；B 未配對 FN → TP = 1、FP = 2、FN = 1。</p>"
     },
     {
      "at": "c6:6",
      "label": "Precision、Recall 與信心分數門檻",
      "html": "<ul>\n<li><strong>Precision = TP ÷ (TP + FP)</strong>：模型說是狗的框裡，有多少真的是狗（框得準）。</li>\n<li><strong>Recall = TP ÷ (TP + FN)</strong>：所有真正的狗裡，有多少被找到（找得齊）。</li>\n</ul>\n<p><strong>降低信心分數門檻</strong> → 原本漏掉的被偵測到，<strong>Recall 提高</strong>；但錯誤的框也變多，<strong>Precision 下降</strong>。逐步調整門檻，記錄每組 Precision、Recall，就能畫出 <strong>PR 曲線</strong>。</p>\n<p>例（講義）：模型一把貓誤判（FP）→ P = 2/3、R = 2/2 = 1；模型二 3 隻狗漏 1 隻（FN）→ R = 2/3、P = 2/2 = 1。</p>"
     },
     {
      "at": "c6:7",
      "label": "AP、mAP、AP@0.5、AP@[.5:.95]",
      "html": "<ul>\n<li><strong>AP（Average Precision）</strong>：<strong>Precision-Recall 曲線下的面積</strong>，會隨 IoU 門檻而改變。</li>\n<li><strong>mAP</strong>：所有類別 AP 的平均，是<strong>比較物件偵測模型最常用的標準指標</strong>。</li>\n<li><strong>AP@0.5</strong>：IoU 門檻設為 0.5 時算出的 AP。</li>\n<li><strong>AP@[.5:.95]</strong>：COCO 的主要指標，IoU 門檻從 0.5 到 0.95（每 0.05 一個）各算 AP 再平均 <span class=\"tag add\">補充</span>，要求框得更準。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：5 個真實物件、8 個預測依信心排序為「對對錯對錯對錯錯」，AP = 0.4×1 + 0.2×0.75 + 0.2×0.667 ≈ 0.683；若另一類 AP 0.80，mAP = (0.683 + 0.80) ÷ 2 ≈ 0.742。</p>\n</div>"
     },
     {
      "at": "c6:8",
      "label": "COCO 資料集",
      "html": "<p>COCO（Common Objects in Context），Microsoft 2014 年發布，是<strong>物件偵測最常用的基準資料集</strong>：約 <strong>33 萬張影像、80 個類別、超過 150 萬個標註物件</strong>；提供偵測、實例分割、關鍵點偵測、影像描述等標註；主要指標 <strong>AP@[.5:.95]</strong>，另報告 AP@0.5、AP@0.75 與小、中、大物件的 AP。</p>"
     }
    ]
   },
   {
    "title": "R-CNN 家族（2.8～2.10）",
    "items": [
     {
      "at": "c6:9",
      "label": "R-CNN 的流程與 Selective Search",
      "html": "<ol>\n<li><strong>候選區域生成</strong>：用 <strong>Selective Search</strong> 每張圖產生約 <strong>2k 個</strong>候選區域。</li>\n<li><strong>特徵提取</strong>：每個區域縮放成 <strong>227×227</strong> 送入 CNN，輸出 <strong>4096 維</strong>特徵。</li>\n<li><strong>類別判斷</strong>：特徵送入<strong>每一類的 SVM</strong> 判斷是否屬於該類。</li>\n<li><strong>位置精修</strong>：用<strong>回歸器</strong>修正候選框位置。</li>\n</ol>\n<p>Selective Search（傳統方法、<strong>不需要訓練</strong>）：依像素相似度切成大量小區塊 → 計算相鄰區塊相似度（顏色、紋理、大小、形狀吻合度）→ 合併最相似的兩塊 → 重複直到整張合成一個 → 過程中出現過的每個區塊都框起來當候選區域。缺點：<strong>慢（每張約 2 秒）</strong>，後來被 Faster R-CNN 的 RPN 取代。</p>"
     },
     {
      "at": "c6:10",
      "label": "R-CNN 用 SVM 的原因",
      "html": "<p>微調 CNN 時，<strong>IoU ≥ 0.5</strong> 的區域都算正樣本，包含許多<strong>定位不準</strong>的框；SVM <strong>只以真實框為正樣本</strong>（負樣本是 IoU &lt; 0.3 的區域），<strong>對定位要求更嚴格</strong>，效果較好。後來 Fast R-CNN 改善訓練方式後就不再需要 SVM。</p>"
     },
     {
      "at": "c6:11",
      "label": "R-CNN 的位置精修（邊界框回歸）",
      "html": "<p>每個類別各訓練一個<strong>線性回歸器</strong>，輸入 CNN 特徵，預測<strong>四個轉換參數</strong>：兩個控制<strong>中心點平移</strong>，兩個控制<strong>寬高縮放</strong>。不直接預測座標，是因為 <strong>CNN 只看得到框內的內容，不知道框在整張影像中的位置</strong>，所以改為預測「框該怎麼調整」，再套用到候選框原本的座標上。</p>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：候選框中心 (100,100)、寬 50、高 80；真實框中心 (110,90)、寬 60、高 100 → \\(t_x=10/50=0.2\\)、\\(t_y=-10/80=-0.125\\)、\\(t_w=\\ln(60/50)\\approx0.182\\)、\\(t_h=\\ln(100/80)\\approx0.223\\)。</p>\n</div>"
     },
     {
      "at": "c6:12",
      "label": "R-CNN 的缺點",
      "html": "<ul>\n<li><strong>速度慢</strong>：約 2000 個候選區域<strong>各自送進 CNN</strong>，大量重複運算。</li>\n<li><strong>訓練繁瑣</strong>：CNN 微調、SVM、回歸器<strong>三階段各自訓練</strong>，無法一起最佳化。</li>\n<li><strong>佔儲存空間</strong>：訓練 SVM 和回歸器前要先把所有特徵存到硬碟。</li>\n<li><strong>候選區域生成是瓶頸</strong>：Selective Search 無法透過訓練改進，且速度慢。</li>\n</ul>"
     },
     {
      "at": "c6:13",
      "label": "Fast R-CNN 與 ROI Pooling",
      "html": "<ol>\n<li><strong>整張影像只過一次 CNN</strong>：得到特徵圖後，把 ROI 座標投影到特徵圖上擷取特徵（候選區域仍用 Selective Search）。</li>\n<li><strong>ROI Pooling</strong>：把大小不一的 ROI 特徵<strong>統一成固定尺寸</strong>（例如 7×7，把 ROI 切成 7×7 格、每格取最大值），才能送進全連接層，並<strong>沿用預訓練 VGG 的 FC 層</strong>。</li>\n<li><strong>分類與回歸一起訓練</strong>：拿掉 SVM，改用 softmax，和邊界框回歸同時訓練，不再分階段。</li>\n</ol>\n<p>效果：訓練快約 10 倍、推論（不含候選區域）快 100 倍以上；但含 Selective Search 仍需 2.3 秒，<strong>候選區域成為新瓶頸</strong> → Faster R-CNN。</p>"
     },
     {
      "at": "c6:14",
      "label": "Faster R-CNN 的 RPN 與 Anchor",
      "html": "<ul>\n<li><strong>RPN（Region Proposal Network）</strong>：用神經網路<strong>取代 Selective Search</strong>產生候選區域，和偵測網路<strong>共用卷積特徵圖</strong>，只需約 <strong>10 毫秒</strong>（SS 約 2 秒）。</li>\n<li><strong>Anchor</strong>：預先定義好<strong>不同大小、不同長寬比</strong>的框，當候選區域的「起點」。原文 3 種尺寸（128²、256²、512²）× 3 種長寬比（1:1、1:2、2:1），每個位置 <strong>k = 9</strong> 個。</li>\n<li>RPN 在特徵圖上用 <strong>3×3 卷積</strong>滑動，每個位置兩個分支：物件分支每個 anchor 2 個分數（物件／背景），共 <strong>18</strong>；位移分支每個 anchor 4 個調整參數，共 <strong>36</strong>。</li>\n<li>RPN <strong>只判斷有沒有物件，不判斷類別</strong>；NMS 後取分數最高約 <strong>300 個</strong>送入 Fast R-CNN。</li>\n</ul>\n<p>例（講義）：VGG16、約 1000×600 → 特徵圖約 60×40 → \\(60\\times40\\times9\\approx20{,}000\\) 個 anchor。</p>"
     }
    ]
   }
  ]
 },
 {
  "id": "c6-2",
  "ch": "c6",
  "title": "C6-2 物件偵測（Part 2）",
  "groups": [
   {
    "title": "YOLO（2.1～2.5）",
    "items": [
     {
      "at": "c6-2:1",
      "label": "YOLO 的核心想法",
      "html": "<p>YOLO（You Only Look Once，2015）是 <strong>single-stage detector</strong>，<strong>一次 forward 就同時預測位置與類別</strong>，不需要先產生候選區域。R-CNN 家族表現好但速度是大問題，YOLO 希望找到<strong>速度和準確率之間的平衡</strong>。做法是把影像切成 <strong>S×S 網格</strong>（v1 為 7×7），標註框<strong>中心點落在哪個 cell，就由該 cell 負責</strong>預測這個物體。</p>"
     },
     {
      "at": "c6-2:2",
      "label": "YOLO v1 的輸出 7×7×30",
      "html": "<ul>\n<li>每個 cell 預測 <strong>B = 2</strong> 個框，每個框 5 個值 \\((x,y,w,h,\\text{confidence})\\)。</li>\n<li>每個 cell 另有 <strong>C 個類別條件機率</strong>（只有一組，和 B 無關）。</li>\n<li>輸出維度 \\(S\\times S\\times(B\\times5+C)\\)；PASCAL VOC 中 S = 7、B = 2、C = 20 → \\(7\\times7\\times(10+20)=7\\times7\\times30\\)。</li>\n</ul>\n<p>\\((x,y)\\)：框中心在該 cell 內的相對位置（0～1）；\\((w,h)\\)：相對整張影像的比例；confidence 的訓練目標是 \\(\\Pr(\\text{Object})\\times\\text{IoU}\\)。</p>"
     },
     {
      "at": "c6-2:3",
      "label": "YOLO 得到偵測結果的方式",
      "html": "<ol>\n<li>每個框的 <strong>class score = 該框的 confidence × 該 cell 的類別機率</strong>（98 個框 × 20 類 = 1960 個分數）。</li>\n<li>分數<strong>低於 threshold</strong> 的刪除。</li>\n<li>同一物體仍可能被相鄰 cell 重複框到 → <strong>NMS</strong>。</li>\n</ol>\n<p>例（講義）：Box 1 confidence 0.9、Box 2 0.1、Dog 機率 0.8 → Dog 分數 0.72、0.08；門檻 0.2 → 只留 Box 1 的 Dog。</p>"
     },
     {
      "at": "c6-2:4",
      "label": "YOLO 的正負樣本與 Loss",
      "html": "<ul>\n<li>標註框中心所在的 cell 是正樣本，其他 48 個是負樣本；類別目標為 one-hot（Dog = 1）。</li>\n<li>該 cell 的 2 個預測框中，與標註框 <strong>IoU 較高的負責</strong>：座標往標註靠近、<strong>confidence 目標 = IoU</strong>；另一框 confidence 目標 0、座標不調。</li>\n<li>無物體 cell 的框 confidence 目標 0，類別與座標都不訓練。</li>\n</ul>\n<p>Loss = <strong>Localization loss</strong>（只算負責的框）＋ <strong>Confidence loss</strong>（負責的框目標 IoU，其他框目標 0）＋ <strong>Classification loss</strong>（只算物體中心所在的 cell）。</p>"
     },
     {
      "at": "c6-2:5",
      "label": "YOLO v1 的優點與限制",
      "html": "<ul>\n<li>優點：<strong>速度快（45 FPS）</strong>可即時；<strong>End-to-end</strong> 單一網路訓練；看整張圖，<strong>背景誤判少</strong>。</li>\n<li>限制：mAP 不如 Fast／Faster R-CNN；<strong>定位不夠精準</strong>（直接回歸座標、特徵多次下採樣較粗糙）；<strong>不擅長密集的小物體</strong>（每個 cell 只有一組類別機率、最多兩個框，例如鳥群）。</li>\n</ul>"
     }
    ]
   },
   {
    "title": "SSD（2.6～2.8）",
    "items": [
     {
      "at": "c6-2:6",
      "label": "SSD 的結構與多尺度預測",
      "html": "<p>SSD 由 <strong>Feature Map Extractor</strong>（論文用 VGG16）和<strong>額外的卷積層 ＋ 偵測頭</strong>組成，<strong>從 6 個不同大小的特徵圖輸出預測</strong>，合併後做 NMS。</p>\n<p><strong>淺層大特徵圖</strong>（如 8×8）格子小，配小的 default box，<strong>負責小物體</strong>；<strong>深層小特徵圖</strong>（如 4×4）格子大，配大的 default box，<strong>負責大物體</strong>；每個位置再搭配不同長寬比。</p>"
     },
     {
      "at": "c6-2:7",
      "label": "SSD 的 Default Box 與偵測頭",
      "html": "<p>Default box 是<strong>事先設定好的固定框</strong>（不是網路提出的）。以 5×5×256 特徵圖、每位置 3 個框為例：共 \\(5\\times5\\times3=75\\) 個；localization 3×3 卷積輸出 \\(5\\times5\\times12\\)（3 框 × 4 偏移量 dx, dy, dw, dh）；confidence 輸出 \\(5\\times5\\times63\\)（3 框 × 21 類，含背景，經 softmax）。</p>\n<p>和 YOLO 的差異：<strong>每個框有自己的一組類別機率</strong>；<strong>背景直接當一個類別</strong>，不需另外的 confidence；預測<strong>相對 default box 的偏移量</strong>，比直接預測座標容易學準。</p>"
     },
     {
      "at": "c6-2:8",
      "label": "SSD 的訓練與 Hard Negative Mining",
      "html": "<ul>\n<li>正樣本：與標註框 IoU 最高的 default box，以及所有 <strong>IoU &gt; 0.5</strong> 的 default box；其餘為負樣本（背景）。</li>\n<li><strong>Hard negative mining</strong>：負樣本只保留 <strong>loss 最高</strong>的部分，<strong>正負比例 1:3</strong>，解決正負樣本不平衡。</li>\n<li>Loss = localization（<strong>Smooth L1</strong>）＋ confidence（<strong>softmax cross-entropy</strong>）。</li>\n<li>優點：速度快、多尺度使 mAP 在當時超越 YOLO 與 Faster R-CNN、端到端。限制：小物體仍不理想（conv4_3 位置太淺、語意不足）、預設框需手動設計、正負樣本不平衡。</li>\n</ul>"
     }
    ]
   },
   {
    "title": "YOLOv3（2.9）",
    "items": [
     {
      "at": "c6-2:9",
      "label": "YOLOv3 的三項改進",
      "html": "<ol>\n<li><strong>多尺度預測（類似 FPN）</strong>：在 13×13（大）、26×26（中）、52×52（小）三種特徵圖預測（416×416 輸入），改善小物體偵測。</li>\n<li><strong>Darknet-53</strong>：53 層卷積、含殘差連接的骨幹。</li>\n<li><strong>Anchor box 與 multi-label 分類</strong>：每個 anchor 有自己的類別預測；改用多個獨立 <strong>Sigmoid</strong>，允許一個物體有多個標籤。</li>\n</ol>\n<p>為什麼要多尺度：最後一層<strong>語意豐富但空間資訊少</strong>，小物體容易漏；偵測小物體需要高解析度、辨認需要高語意，<strong>單一層無法兼顧</strong>。</p>"
     },
     {
      "at": "c6-2:10",
      "label": "YOLOv3 的 Anchor 與輸出維度",
      "html": "<ul>\n<li>以 <strong>k-means</strong> 對 COCO 標註框寬高聚類出 9 種，每個尺度 3 個；<strong>由資料聚類得出，不需人工設計</strong>。</li>\n<li>分配：先用 IoU 比較標註框和 anchor 的<strong>寬高（只比形狀、不含位置）</strong>找最接近的 anchor（決定尺度），再依物體中心決定 cell；每個物體只由一個預測負責。</li>\n<li>輸出：每個尺度 \\(S\\times S\\times B\\times(5+C)\\)，13×13 為 \\(13\\times13\\times3\\times85=13\\times13\\times255\\)。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：100×80 的物體和 (116, 90) 的形狀 IoU ≈ 0.766 最高 → 由 13×13 層負責；三層合計 \\((13^2+26^2+52^2)\\times3=10{,}647\\) 個預測框。</p>\n</div>"
     }
    ]
   },
   {
    "title": "EfficientDet（2.10）",
    "items": [
     {
      "at": "c6-2:11",
      "label": "EfficientDet 與 BiFPN",
      "html": "<ul>\n<li><strong>Efficient multi-scale feature fusion</strong>：FPN 直接相加、不分重要性，但不同解析度的貢獻不同。</li>\n<li><strong>Model scaling</strong>：多數偵測器只加大骨幹或解析度，但特徵融合網路與預測網路的大小也影響準確率與效率。</li>\n</ul>\n<p>BiFPN 兩方面改良：<strong>雙向的連接方式</strong>（以 PANet 為基礎，移除只有一個輸入的節點、加入同層跳接、雙向結構當成一層重複堆疊）與<strong>加權的融合方式</strong>（每個輸入乘<strong>可學習的權重</strong>再相加）。並用一個係數 \\(\\phi\\) 做 compound scaling，從 D0 到 D7。</p>"
     },
     {
      "at": "c6-2:12",
      "label": "EfficientDet 在 GPU 上的速度",
      "html": "<p>GPU 擅長大量、密集的矩陣運算。<strong>depthwise 卷積每讀一筆資料只做很少計算</strong>，GPU 大部分時間花在搬資料；<strong>BiFPN 有許多小型融合節點</strong>又重複堆疊，產生大量必須依序執行的小步驟，每一步都有啟動開銷。所以 <strong>FLOPs 低不代表實際速度快</strong>。</p>"
     }
    ]
   },
   {
    "title": "Vision Transformer（2.11）",
    "items": [
     {
      "at": "c6-2:13",
      "label": "Self-attention 與 RNN／LSTM",
      "html": "<p>RNN、LSTM 以<strong>線性方式</strong>一個字一個字處理句子，<strong>無法考慮到後面的資訊</strong>。例：「…until it was full」的 it 指杯子，「…until it was empty」的 it 指水罐，要看到後面的字才知道。Transformer 用 <strong>self-attention</strong> 計算<strong>每一對詞之間的關係</strong>，讓模型關注非局部的特徵。</p>"
     },
     {
      "at": "c6-2:14",
      "label": "ViT 的輸入",
      "html": "<p>以 ViT-Base/16（224×224）為例：</p>\n<ol>\n<li>切成 16×16 的 patch：每邊 \\(224\\div16=14\\)，共 \\(14\\times14=196\\) 個。</li>\n<li>每個 patch 攤平成 \\(16\\times16\\times3=768\\) 個數值，經<strong>線性投影</strong>成 D 維的 <strong>patch embedding</strong>（相當於 NLP 的一個 token）。</li>\n<li>序列最前面加可學習的 <strong>[class] token</strong>，最後用它的輸出分類。</li>\n<li>加上<strong>位置嵌入</strong>（通常可學習），因為 self-attention 本身不考慮順序。</li>\n<li>197 個 token 送入標準 Transformer encoder。</li>\n</ol>"
     },
     {
      "at": "c6-2:15",
      "label": "ViT 與 CNN 的比較",
      "html": "<ul>\n<li><strong>感受野</strong>：CNN（3×3 卷積）每多一層只擴大 2 個像素，要堆很多層才看到整張圖；<strong>Self-attention 從第一層就能和所有 patch 互動</strong>，感受野是整張圖。</li>\n<li><strong>資料需求</strong>：CNN 天生帶有<strong>局部性</strong>與<strong>平移不變性</strong>兩個假設，省下學習負擔；ViT 沒有這些假設，彈性大但<strong>需要大量資料</strong>：只用 ImageNet-1k 不如 ResNet，ImageNet-21k 相當，JFT-300M 才超越；DeiT 改進訓練方法後只用 ImageNet-1k 也能表現良好。</li>\n</ul>"
     }
    ]
   },
   {
    "title": "DETR（2.12）",
    "items": [
     {
      "at": "c6-2:16",
      "label": "DETR 的架構與 Object Queries",
      "html": "<p>DETR（Facebook AI Research，2020）把物件偵測視為<strong>集合預測</strong>問題，直接輸出一組物體。架構：<strong>CNN 骨幹 ＋ Transformer encoder-decoder</strong>。</p>\n<ul>\n<li>和 ViT 不同：<strong>不切 patch</strong>，把 CNN 特徵圖上每個位置當 token；位置編碼用<strong>固定的二維正弦函數</strong>（ViT 是可學習的）。</li>\n<li><strong>Object queries</strong>：可學習的嵌入向量，數量固定（通常 100）；query 之間的 self-attention 協調誰負責哪個物體，cross-attention 到影像特徵上找物體；每個 query 經 FFN 輸出一個類別與框，多的輸出 <strong>no object</strong>。</li>\n</ul>"
     },
     {
      "at": "c6-2:17",
      "label": "DETR 與匈牙利演算法",
      "html": "<p><strong>集合預測</strong>：每個物體只對應一個預測，所以不需要 NMS。訓練時用<strong>匈牙利演算法</strong>找<strong>整體配對成本最低的一對一配對</strong>，讓每個標註物件只對應一個預測，其餘學習輸出「沒有物體」。它<strong>只在訓練時使用</strong>，位於 decoder 輸出之後、計算 loss 之前。</p>\n<p>例（講義）：最佳配對 標註1–預測4、標註2–預測1、標註3–預測3、標註4–預測2，總成本 8 + 7 + 3 + 6 = 24；貪婪法先選 1（標註4–預測4），總成本至少 26。</p>"
     },
     {
      "at": "c6-2:18",
      "label": "DETR 的優缺點",
      "html": "<ul>\n<li>優點：<strong>端對端</strong>（不需 NMS 等人工後處理）、<strong>不依賴 anchor</strong>、<strong>全域注意力</strong>（大物體表現明顯較佳）。</li>\n<li>缺點：<strong>收斂慢</strong>（約 500 epoch，Faster R-CNN 約 36；一對一配對讓正樣本少、訓練訊號稀疏，attention 一開始平均分散）；<strong>小物體較弱</strong>（只用 1/32 的特徵圖）；<strong>計算量高</strong>（encoder self-attention 與特徵圖像素數平方成正比，無法像 FPN 用高解析度多尺度特徵）。</li>\n</ul>"
     }
    ]
   }
  ]
 },
 {
  "id": "c7",
  "ch": "c7",
  "title": "C7 影像分割",
  "groups": [
   {
    "title": "什麼是分割（2.1～2.3）",
    "items": [
     {
      "at": "c7:1",
      "label": "影像分割與像素分群",
      "html": "<p>影像分割是<strong>替影像中的每一個像素標上類別</strong>。傳統方法把每個像素當成特徵向量（RGB，也可加 x, y 座標），用 <strong>K-means</strong> 分成 K 群；但<strong>哪幾群屬於物體仍要由人挑選</strong>。真實場景類別多、雜亂、常有遮擋，而且<strong>顏色相同不代表是同一個物體</strong>（灰色的車、路面、建築），所以需要<strong>能理解語意的模型</strong>，而不只是看顏色。</p>"
     },
     {
      "at": "c7:2",
      "label": "語意分割與 Encoder-Decoder",
      "html": "<p>語意分割 = <strong>逐像素分類</strong>：輸入 H×W×3，網路輸出 <strong>H×W×C</strong> 的分數，再對每個像素取 <strong>argmax</strong> 得到 H×W 的標籤圖。若每一層都維持原始解析度，<strong>計算量太大</strong>，所以<strong>先降採樣擷取整體脈絡，再升採樣還原像素層級的細節</strong>：</p>\n<ul>\n<li><strong>Encoder</strong>：擷取特徵，通常沿用 VGG、ResNet、MobileNet 等分類網路當 backbone；長寬 ↓、channel 數 ↑；輸出尺寸小、語意豐富的特徵圖。</li>\n<li><strong>Decoder</strong>：逐步還原空間解析度，產生逐像素預測；長寬 ↑、channel 數 ↓；輸出 H×W×C 的分割圖。</li>\n</ul>"
     },
     {
      "at": "c7:3",
      "label": "語意分割與實例分割",
      "html": "<ul>\n<li><strong>Semantic segmentation</strong>：每個像素分類別，同類的不同個體不分開。模型：<strong>FCN、U-Net、SegNet</strong>。</li>\n<li><strong>Instance segmentation</strong>：還要分開每一個物體。模型：<strong>Mask R-CNN</strong>（先偵測物體，再預測每個物體的 mask）。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>💬 白話</strong> <span class=\"tag add\">補充</span>：三隻羊，語意分割把牠們都塗成「羊」色；實例分割塗成羊 1、羊 2、羊 3。</p>\n</div>"
     }
    ]
   },
   {
    "title": "FCN 與上採樣（2.4～2.6）",
    "items": [
     {
      "at": "c7:4",
      "label": "FCN（Fully Convolutional Network）",
      "html": "<p>FCN（Fully Convolutional Networks）<strong>把 CNN 的全連接層換成卷積層，保留空間資訊</strong>，再用<strong>升採樣</strong>把縮小的特徵圖還原成原圖大小。全連接層<strong>要求固定輸入大小</strong>，換成卷積後<strong>可以輸入任意大小的圖片</strong>；輸出也從一個類別分數，變成一張粗糙的 <strong>heatmap</strong>。訓練時 ground truth 整理成 C 個 channel 的 <strong>one-hot</strong>，softmax 輸出用 <strong>cross-entropy</strong> 逼近。</p>"
     },
     {
      "at": "c7:5",
      "label": "Transposed Convolution 與棋盤狀紋路",
      "html": "<ul>\n<li>一般卷積是<strong>多對一</strong>，輸出變小；Transposed convolution 是<strong>一對多</strong>：每個輸入值乘上 kernel 後「蓋」到輸出上，<strong>重疊處相加</strong>，輸出變大；kernel 權重<strong>可以透過訓練學習</strong>。又稱 deconvolution，但<strong>不是卷積的數學反運算</strong>。</li>\n<li><strong>Checkerboard artifacts</strong>：<strong>kernel size 無法被 stride 整除</strong>時，輸出某些位置被重複疊加，形成棋盤狀紋路。</li>\n<li>解法：使用<strong>能被 stride 整除的 kernel</strong>（如 kernel 4、stride 2）；或<strong>先放大再卷積</strong>（較常見）：先用固定規則（nearest 直接複製、bilinear 平滑內插）放大，再接一般卷積讓模型學習，<strong>每個輸出位置都由相同數量的輸入計算</strong>。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：1 維輸入 4 個 1、kernel 3、stride 2 → 輸出長度 \\((4-1)\\times2+3=9\\)，各位置被蓋到的次數 1,1,2,1,2,1,2,1,1，交錯不均；kernel 4 → 長度 10，次數 1,1,2,2,2,2,2,2,1,1，中間均勻。</p>\n</div>"
     },
     {
      "at": "c7:6",
      "label": "FCN-16s、FCN-8s",
      "html": "<p>從 1/32 直接放大 32 倍，物體邊界非常粗糙。FCN 把 encoder <strong>較淺層、解析度較高的特徵圖</strong>接過來，和放大後的結果<strong>相加（skip connection, element-wise addition）</strong>；相加前先用 <strong>1×1 卷積</strong>把 pool4、pool3 的 channel 數轉成類別數 C。</p>\n<ul>\n<li><strong>FCN-16s</strong>：conv7 放大 2 倍，與 pool4（1/16）相加，再放大 16 倍。</li>\n<li><strong>FCN-8s</strong>：上一步結果再放大 2 倍，與 pool3（1/8）相加，再放大 8 倍。</li>\n</ul>\n<p><strong>越淺層的特徵，保留越多位置細節</strong>。</p>"
     }
    ]
   },
   {
    "title": "U-Net 與 SegNet（2.7～2.8）",
    "items": [
     {
      "at": "c7:7",
      "label": "U-Net",
      "html": "<p>2015 年提出，原本用於<strong>生物醫學影像分割</strong>。<strong>U 字形</strong>：左半邊逐步縮小（contracting path），右半邊逐步放大（expansive path），<strong>每一層都有串接（concatenate）的 skip connection</strong>。</p>\n<ul>\n<li>和 FCN 比：skip connection 數量 FCN 2 條（pool4、pool3）vs U-Net 每一層都有；融合方式 FCN <strong>相加</strong> vs U-Net <strong>串接</strong>；decoder FCN 幾乎沒有卷積層 vs U-Net 每次放大後接兩層 3×3 卷積、和 encoder 對稱。</li>\n<li>優點：<strong>分割較精細</strong>（保留空間位置與細節，適合需要精確邊界的任務）；結構簡單、容易延伸（3D U-Net、Attention U-Net、UNet++）；應用廣泛（pix2pix、Stable Diffusion）。</li>\n<li>代價：<strong>記憶體用量大</strong>（每層 encoder 特徵圖都要保留到 decoder，串接後 channel 數加倍）。</li>\n</ul>"
     },
     {
      "at": "c7:8",
      "label": "SegNet",
      "html": "<p>SegNet（2015）的 encoder 直接使用 <strong>VGG16 的 13 層卷積</strong>（拿掉全連接層）。做 max pooling 時<strong>額外記下每個最大值原本的位置（max pooling index）</strong>；decoder 做 <strong>Unpooling</strong>：依記下的位置把值放回原處，其他補 0，再接卷積把稀疏的空格填滿。Unpooling 不需要學習參數，可學習的部分在後面的卷積。</p>\n<p><strong>省記憶體</strong>：U-Net 要保留整張特徵圖給 decoder 串接；SegNet 只需保留位置索引（每個 2×2 區塊記住最大值在 4 格中的哪一格），適合自駕車等即時場景。<strong>代價</strong>：只傳了「位置」、沒傳「特徵內容」，邊界細節通常不如 U-Net。</p>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：224×224×64 的特徵圖，U-Net 存 32-bit 浮點數約 12.8 MB；SegNet 存 112×112×64 個 2-bit 索引約 0.2 MB。</p>\n</div>"
     }
    ]
   },
   {
    "title": "Mask R-CNN 與 RoIAlign（2.9～2.10）",
    "items": [
     {
      "at": "c7:9",
      "label": "Mask R-CNN",
      "html": "<p><strong>Faster R-CNN ＋ mask 分支 ＋ RoIAlign</strong>。mask 分支替<strong>每個候選區域預測一張 mask</strong>；RoIAlign 取代 RoIPool，避免四捨五入造成的位置偏移；實作常搭配 <strong>ResNet ＋ FPN</strong> 當 backbone。缺點：<strong>模型大、速度較慢</strong>（論文約 5 fps），不適合即時運算。</p>"
     },
     {
      "at": "c7:10",
      "label": "RoIAlign",
      "html": "<p>RoIPool 會做<strong>兩次四捨五入</strong>（ROI 投影到特徵圖、切成格子），對 bounding box 影響不大，但 <strong>mask 需要像素層級的精確位置</strong>。RoIAlign <strong>保留小數、不做四捨五入</strong>，改用 <strong>bilinear interpolation</strong> 計算數值：</p>\n<ol>\n<li>候選區域切成固定格數（例 3×3），每格寬高用小數（6.25 ÷ 3 ≈ 2.08、4.53 ÷ 3 ≈ 1.51）。</li>\n<li>每格取 2×2 個取樣點（1/3、2/3 處）。</li>\n<li>每個取樣點用周圍 4 個格子中心的值做雙線性內插。</li>\n<li>每格 4 個點取最大值（實作上也常用平均）。</li>\n</ol>\n<p>例（講義）：P = (9.94, 7.01)，A = 0.56×0.1 + 0.44×0.2 = 0.144；B = 0.56×1 + 0.44×0.7 = 0.868；P = 0.49×0.144 + 0.51×0.868 ≈ 0.51。<strong>距離越近權重越大</strong>：每個值乘的權重是「另一邊」的距離。</p>"
     }
    ]
   },
   {
    "title": "評估指標（2.11）",
    "items": [
     {
      "at": "c7:11",
      "label": "Pixel Accuracy、IoU、mIoU、Dice",
      "html": "<ul>\n<li><strong>Pixel Accuracy</strong> = 類別預測正確的像素 ÷ 所有像素。<strong>對小物體不敏感</strong>、<strong>不適合類別嚴重不平衡</strong>（95% 是背景時全猜背景也有 95%）。</li>\n<li><strong>IoU</strong> = 交集 ÷ 聯集（預測區域與實際區域）。</li>\n<li><strong>mIoU</strong> = 所有類別 IoU 的平均，<strong>每個類別權重相同</strong>，小物體類別和背景一樣重要。</li>\n<li><strong>Dice</strong> = 2 × 交集 ÷（預測 ＋ 實際）。和 IoU 一樣<strong>不看背景（TN）</strong>，適合不平衡資料；重疊算兩次所以數值比 IoU 高，<strong>Dice = 2·IoU / (1 + IoU)</strong>，比較模型時排名相同；醫學影像常用 <strong>Dice loss</strong>，避免模型只學會猜背景。</li>\n</ul>\n<p>例（講義）：實際 13 格、預測 8 格、交集 8、聯集 13、錯 5 格（共 25 格）→ PA = 20/25 = 0.8、IoU = 8/13 ≈ 0.615、Dice = 16/21 ≈ 0.762。</p>"
     },
     {
      "at": "c7:12",
      "label": "四種分割模型的比較",
      "html": "<div class=\"table-wrap\"><table>\n<thead><tr><th></th><th>FCN</th><th>U-Net</th><th>SegNet</th><th>Mask R-CNN</th></tr></thead>\n<tbody>\n<tr><td>任務</td><td>Semantic</td><td>Semantic</td><td>Semantic</td><td>Instance</td></tr>\n<tr><td>核心做法</td><td>FC 換成卷積</td><td>對稱 U 形 encoder-decoder</td><td>encoder-decoder ＋ pooling 位置索引</td><td>Faster R-CNN ＋ mask 分支 ＋ RoIAlign</td></tr>\n<tr><td>融合 encoder 細節</td><td>2 條 skip，相加</td><td>每層 skip，串接</td><td>每層傳位置索引</td><td>FPN</td></tr>\n<tr><td>輸出</td><td>類別圖</td><td>類別圖</td><td>類別圖</td><td>每個物體一個框 ＋ 一張 mask</td></tr>\n<tr><td>計算資源</td><td>較少</td><td>較多</td><td>較少</td><td>較多</td></tr>\n</tbody>\n</table></div>"
     }
    ]
   }
  ]
 },
 {
  "id": "c8",
  "ch": "c8",
  "title": "C8 生成模型：AE、VAE、GAN 與 Diffusion",
  "groups": [
   {
    "title": "Autoencoder（2.1～2.3）",
    "items": [
     {
      "at": "c8:1",
      "label": "Autoencoder（AE）的架構與訓練",
      "html": "<p>Autoencoder 是一種<strong>非監督式學習</strong>技術，用於<strong>表徵學習</strong>。使用<strong>瓶頸（Bottleneck）架構</strong>，強迫模型學出輸入資料的<strong>壓縮知識表徵</strong>：Encoder 壓縮 → Bottleneck → Decoder 重建。</p>\n<ul>\n<li><strong>輸入與輸出的維度相同</strong>，因為要重建的就是輸入本身。</li>\n<li>損失函數懲罰<strong>重建誤差（Reconstruction Error）</strong>，可用 <strong>MSE</strong> 或 <strong>BCE</strong>（用 BCE 時像素值需先正規化到 [0, 1]）。</li>\n<li><strong>目標資料（target）與訓練資料相同</strong>；驗證時也一樣。</li>\n<li>輸入特徵<strong>彼此相關</strong>時效果特別好；影像任務改用卷積層，解碼器用上採樣還原尺寸。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：MNIST 784 → 32 → 784，壓縮約 24.5 倍；像素 (1, 0, 0.5) 重建成 (0.9, 0.2, 0.5)，MSE ≈ 0.0167。</p>\n</div>"
     },
     {
      "at": "c8:2",
      "label": "AE 的應用",
      "html": "<ul>\n<li><strong>去雜訊</strong>（影像、音訊）：輸入有雜訊的圖，重建出乾淨的原圖。</li>\n<li><strong>影像修補（Image Inpainting）</strong>：輸入缺一塊的圖，重建出完整的圖。</li>\n<li><strong>資訊檢索</strong>：相似的圖壓縮後向量也相近，用向量找相似的圖。</li>\n<li><strong>異常偵測</strong>：<strong>只用正常資料訓練，重建不好的就是異常</strong>。</li>\n<li>真實應用：<strong>DLSS</strong>（深度學習超級取樣）以低解析度渲染再放大到 4K，NVIDIA 說明用的是卷積自編碼器。</li>\n</ul>"
     },
     {
      "at": "c8:3",
      "label": "AE 的限制",
      "html": "<ul>\n<li><strong>有損壓縮（lossy）</strong>：解壓縮後的品質比原始資料差。</li>\n<li><strong>資料特定性（data-specific）</strong>：只能學到特定領域的表徵，例如用 MNIST 訓練的不能用在手寫字母上。</li>\n<li>（2.4）潛在空間不連續，<strong>無法憑空生成</strong>像樣的新圖。</li>\n</ul>"
     }
    ]
   },
   {
    "title": "VAE（2.4～2.6）",
    "items": [
     {
      "at": "c8:4",
      "label": "AE 不能生成新圖與 VAE 的解法",
      "html": "<p>AE 把一張圖壓成潛在空間中的<strong>一個固定座標點</strong>，點在空間中<strong>不連續</strong>，在兩點中間隨便選一個位置解碼，通常得到無意義的雜訊。VAE <strong>不壓成一個點，而是壓成一個機率分佈</strong>，告訴解碼器「特徵大概在這個範圍」，使<strong>潛在空間連續且平滑</strong>，兩群中間的點也能解碼出合理的圖。比喻：<strong>AE 死背標準答案；VAE 學會規律和範圍</strong>。</p>"
     },
     {
      "at": "c8:5",
      "label": "VAE 的編碼器與重參數化",
      "html": "<p>編碼器輸出兩個向量：<strong>平均值 \\(\\mu\\)</strong>（特徵中心）與<strong>標準差 \\(\\sigma\\)</strong>（變異範圍）。潛在向量 <strong>\\(z=\\mu+\\sigma\\odot\\varepsilon\\)</strong>，\\(\\varepsilon\\) 從標準常態分佈抽樣（中心點 ＋ 一點點隨機雜訊）。因為 z 每次都有點不同，<strong>迫使解碼器學會解讀該「區域」的特徵</strong>，而不是死記某個座標。</p>\n<p><strong>重參數化（Reparameterization Trick）</strong>：若直接從分佈抽 z，z 和 \\(\\mu\\) 之間沒有算式，<strong>算不出梯度</strong>；把隨機性拆到 \\(\\varepsilon\\)，z 變成用 \\(\\mu,\\sigma\\) 算出來的，訓練才能知道「\\(\\mu\\) 改一點，loss 怎麼變」。</p>\n<p>例（講義）：\\(\\varepsilon=1.2\\) 固定，\\(\\mu=2,\\sigma=0.5\\) → z = 2.6；\\(\\mu=2.1\\) → z = 2.7（\\(\\mu\\) +0.1，z 就 +0.1）。</p>"
     },
     {
      "at": "c8:6",
      "label": "VAE 的損失函數",
      "html": "<p><strong>Loss = Reconstruction Loss ＋ KL Divergence</strong>，兩者像拔河：</p>\n<ul>\n<li><strong>Reconstruction Loss</strong>：希望輸出跟輸入越像越好；會讓 \\(\\sigma\\) 趨近 0，<strong>試圖退化回傳統 AE</strong>。</li>\n<li><strong>KL Divergence</strong>：扮演<strong>正則化</strong>，強迫潛在分佈像<strong>標準常態分佈（Mean = 0、Std = 1）</strong>，讓資料點排得緊密均勻，<strong>消除資料之間的斷層</strong>。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：1 維時 \\(\\text{KL}=\\frac12(\\mu^2+\\sigma^2-1-\\ln\\sigma^2)\\)；\\(\\mu=2,\\sigma=0.5\\) → 約 2.32；\\(\\mu=0,\\sigma=1\\) → 0。</p>\n</div>"
     },
     {
      "at": "c8:7",
      "label": "VAE 的缺點",
      "html": "<p>生成的圖<strong>通常比較模糊</strong>。因為<strong>同一個 z 可能對應好幾種圖</strong>，而 <strong>MSE 的最佳解是取平均</strong>；例如某一區的訓練照片頭髮有的偏左、有的偏右，模型就輸出兩者的平均，像兩張照片半透明疊在一起。</p>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：同一個 z 對應的兩張圖，某像素分別是 0 和 1：輸出 0.5 的 MSE 是 0.25，輸出 0 或 1 都是 0.5 → 模型選 0.5（灰色、糊掉）。</p>\n</div>"
     }
    ]
   },
   {
    "title": "GAN（2.7～2.10）",
    "items": [
     {
      "at": "c8:8",
      "label": "GAN 的組成",
      "html": "<p>GAN（Generative Adversarial Network）用<strong>兩個網路互相較勁</strong>：</p>\n<ul>\n<li><strong>生成器（Generator）</strong>：偽鈔製造者，接收<strong>隨機雜訊向量 z</strong>，轉換成一筆合成樣本。</li>\n<li><strong>判別器（Discriminator）</strong>：鑑定專家，同時接收真實樣本與生成樣本，<strong>判斷每一筆是真的還是假的</strong>。</li>\n</ul>\n<p>GAN <strong>不再逐像素比對</strong>，所以生成的圖<strong>比 VAE 清晰得多</strong>。</p>"
     },
     {
      "at": "c8:9",
      "label": "GAN 的損失函數",
      "html": "<ul>\n<li>D 輸出「這張是真圖的機率」，本質上是<strong>二元分類（BCE）</strong>：真圖希望 \\(D(x)\\to1\\)，假圖希望 \\(D(G(z))\\to0\\)。</li>\n<li>G 希望 \\(D(G(z))\\to1\\)，做法是<strong>把假圖的標籤設成「真」</strong>，再算 BCE。</li>\n<li>兩邊目標相反，所以叫「<strong>對抗（Adversarial）</strong>」。</li>\n<li>對照 VAE：VAE 用 MSE 逐像素比對；GAN 讓 D 判斷「像不像真的」，所以細節較銳利。</li>\n</ul>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：D(x) = 0.9、D(G(z)) = 0.2 → D 的 loss = −ln 0.9 − ln 0.8 ≈ 0.105 + 0.223 ≈ 0.329；G 的 loss = −ln 0.2 ≈ 1.609。</p>\n</div>"
     },
     {
      "at": "c8:10",
      "label": "GAN 的訓練流程與停止時機",
      "html": "<ol>\n<li>隨機產生雜訊向量。</li>\n<li>輸入生成器，產生樣本。</li>\n<li>從真實資料取樣，與生成資料混在一起。</li>\n<li>訓練判別器分類這個混合資料，更新它的權重。</li>\n<li><strong>凍結判別器</strong>，產生更多雜訊與合成資料，利用判別器的回饋<strong>更新生成器</strong>。</li>\n</ol>\n<p>GAN 追求的不是最小化 loss，而是兩個網路達到<strong>平衡（Equilibrium）</strong>，理論上判別器完全分不出真假（<strong>輸出 0.5</strong>）。但 loss 是兩個網路互相比較的結果，<strong>不會隨品質穩定下降</strong>，所以實務上<strong>定期看生成的圖，或用 FID</strong>（衡量生成圖與真實圖有多像，<strong>越低越好</strong>）判斷。</p>"
     },
     {
      "at": "c8:11",
      "label": "GAN 的挑戰與模式崩潰",
      "html": "<ul>\n<li><strong>訓練不穩定</strong>：G 與 D 互相追趕、來回震盪，loss 無法穩定。</li>\n<li><strong>對超參數特別敏感</strong>：兩邊學習率稍微失衡，一方就會壓倒另一方，例如 D 太強時 G 幾乎學不到東西。</li>\n<li><strong>模式崩潰（Mode Collapse）</strong>：生成結果<strong>缺乏多樣性</strong>，例如訓練 MNIST 時只會畫 1 和 7；原因是 G 找到<strong>少數幾種騙得過 D 的輸出</strong>，就一直產生這些。</li>\n</ul>"
     },
     {
      "at": "c8:12",
      "label": "GAN 的應用",
      "html": "<p>影像生成（BigGAN、人臉）、Image-to-Image（pix2pix 白天轉夜景、素描轉照片）、Text-to-Image（StackGAN）、Semantic-to-Photo、超解析度（SRGAN）；創意產業、Deepfakes、資訊安全（合成資料保護隱私）、<strong>醫療</strong>（藥物開發、資料擴增：肝臟病灶 CT 擴增後敏感度 78.6% → 85.7%、特異度 88.4% → 92.4%）、攝影、影片壓縮（NVIDIA Maxine 每格只傳臉部關鍵點，接收端用 GAN 重建）、行銷素材（一張照片生成多種姿勢）、自動駕駛（白天轉夜晚、合成街景轉真實風格）。</p>"
     }
    ]
   },
   {
    "title": "Diffusion（2.11～2.14）",
    "items": [
     {
      "at": "c8:13",
      "label": "Diffusion 的 Forward 與 Reverse Process",
      "html": "<ul>\n<li>靈感來自熱力學擴散（墨水滴入水中逐漸擴散）。</li>\n<li><strong>Forward Process（Diffusion Process）</strong>：<strong>固定、不需要訓練</strong>；真實圖片 \\(x_0\\) 在 T 個時間步（例如 1000）內每步加入少量<strong>高斯雜訊</strong>，到 \\(x_T\\) 幾乎是標準常態分佈的純雜訊，原始資訊幾乎完全丟失。</li>\n<li><strong>Reverse Process（Denoising Process）</strong>：<strong>需要訓練</strong>；從純雜訊 \\(x_T\\) 推導出 \\(x_{T-1}\\)，最終回到 \\(x_0\\)。模型<strong>不是直接產生圖片，而是預測圖片裡被加了什麼雜訊（Noise Prediction）</strong>，再減去它，得到稍微清晰一點的圖。</li>\n</ul>"
     },
     {
      "at": "c8:14",
      "label": "Diffusion 的網路架構",
      "html": "<ul>\n<li><strong>Backbone</strong>（例：<strong>U-Net</strong>）：接收帶雜訊的圖 \\(x_t\\) 和時間步 t，輸出預測的雜訊。</li>\n<li><strong>Time Embedding</strong>：類似 Transformer 的 Positional Encoding；<strong>t 大：雜訊多，先猜整體輪廓；t 小：雜訊少，只修細節</strong>。</li>\n<li><strong>Conditioning</strong>：例如用 <strong>CLIP</strong> 把文字轉成向量，透過 <strong>Cross-Attention</strong> 注入 U-Net，引導去噪方向。</li>\n</ul>"
     },
     {
      "at": "c8:15",
      "label": "Latent Diffusion Model（LDM）",
      "html": "<p>早期 Diffusion 直接在<strong>像素空間</strong>操作，<strong>計算量極大</strong>（512×512 彩色圖約 78 萬個數值）。LDM：</p>\n<ol>\n<li><strong>Compression</strong>：VAE 編碼器把圖壓小（Stable Diffusion 1.x 約 1.6 萬個數值）。</li>\n<li><strong>Diffusion</strong>：在<strong>潛在空間</strong>加雜訊、去雜訊。</li>\n<li><strong>Reconstruction</strong>：VAE 解碼器還原成圖片。</li>\n</ol>\n<p><strong>生成時不需要編碼器</strong>，直接從潛在空間的雜訊開始。代表模型：<strong>Stable Diffusion</strong>。</p>"
     },
     {
      "at": "c8:16",
      "label": "VAE、GAN、Diffusion 的比較",
      "html": "<div class=\"table-wrap\"><table>\n<thead><tr><th></th><th>VAE</th><th>GAN</th><th>Diffusion</th></tr></thead>\n<tbody>\n<tr><td>核心想法</td><td>壓成分佈再還原</td><td>兩個網路互相對抗</td><td>學會一步步去除雜訊</td></tr>\n<tr><td>生成品質</td><td>較模糊</td><td>銳利</td><td>銳利且細緻</td></tr>\n<tr><td>多樣性</td><td>高</td><td>容易 mode collapse</td><td>高</td></tr>\n<tr><td>生成速度</td><td>快（一次產生）</td><td>快（一次產生）</td><td>慢（要多步去噪）</td></tr>\n<tr><td>訓練穩定度</td><td>穩定</td><td>不穩定</td><td>穩定</td></tr>\n</tbody>\n</table></div>"
     }
    ]
   }
  ]
 },
 {
  "id": "c9",
  "ch": "c9",
  "title": "C9 網路壓縮",
  "groups": [
   {
    "title": "為什麼壓縮（2.1）",
    "items": [
     {
      "at": "c9:1",
      "label": "為什麼需要網路壓縮",
      "html": "<p>要把模型放到<strong>資源有限的裝置</strong>（手機、IoT、邊緣裝置）上：記憶體、運算力、電量有限，還要求<strong>低延遲</strong>，且在本地運算可<strong>保護隱私</strong>、不必上傳雲端。大模型可以被壓縮，是因為深度網路通常<strong>過度參數化（overparameterization）</strong>：參數遠多於實際需要，有大量冗餘；大模型比較容易訓練（優化），訓練完再把多餘的部分去掉。</p>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong>：1 億個參數 × 4 bytes（32-bit）≈ 381.47 MB；改成 8-bit ≈ 95.37 MB。</p>\n</div>"
     }
    ]
   },
   {
    "title": "Network Pruning（2.2～2.5）",
    "items": [
     {
      "at": "c9:2",
      "label": "Network Pruning 的流程",
      "html": "<ol>\n<li>從<strong>訓練好的大模型</strong>開始。</li>\n<li><strong>評估重要性</strong>（權重：絕對值大小；神經元：APoZ 等）。</li>\n<li><strong>移除</strong>不重要的權重或神經元。</li>\n<li><strong>微調（fine-tune）</strong>恢復準確率。</li>\n<li>重複 2～4，<strong>每次剪一點</strong>，直到模型夠小或準確率開始明顯下降。</li>\n</ol>\n<p>一次剪太多，準確率會掉到救不回來。</p>"
     },
     {
      "at": "c9:3",
      "label": "Weight Pruning 與 Neuron Pruning",
      "html": "<ul>\n<li><strong>Weight pruning</strong>：剪個別權重（設成 0），網路形狀變得<strong>不規則（unstructured）</strong>；矩陣大小不變，只是多了很多 0，要靠稀疏格式（如 <strong>CSR</strong>）額外記錄位置，<strong>GPU 擅長規則的矩陣運算，難以加速</strong>（講義圖：稀疏度約 75% 時加速比仍小於 1）。</li>\n<li><strong>Neuron／Filter pruning</strong>：剪掉整個神經元或濾波器，網路仍是<strong>規則（structured）</strong>的，矩陣直接變小，<strong>一般硬體就能加速</strong>、容易實作。</li>\n</ul>"
     },
     {
      "at": "c9:4",
      "label": "APoZ",
      "html": "<p><strong>APoZ（Average Percentage of Zeros）</strong>：一個神經元（ReLU 後）在一批資料上<strong>輸出為 0 的平均比例</strong>。APoZ 越高，代表它大多時候沒有輸出、對結果貢獻小，<strong>優先剪掉</strong>。</p>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong>：1000 筆資料中有 950 次輸出 0 → APoZ = 950 / 1000 = 95%。</p>\n</div>"
     },
     {
      "at": "c9:5",
      "label": "彩券假說（Lottery Ticket Hypothesis）",
      "html": "<ul>\n<li>大模型比較<strong>容易訓練</strong>，小模型直接訓練常常達不到同樣的準確率。</li>\n<li><strong>彩券假說（Lottery Ticket Hypothesis）</strong>：大網路包含很多子網路，就像買很多張彩券，<strong>總有一張中獎</strong>（能訓練得好的子網路）；剪枝就是把它找出來。實驗：剪完的結構<strong>用原本的初始權重</strong>重新訓練可以成功，<strong>重新隨機初始化</strong>則不行。</li>\n<li><strong>Liu et al.（2019）</strong>的不同看法：剪完的結構直接隨機初始化、從頭訓練，也能和剪枝微調一樣好 → 重要的是剪出來的<strong>結構</strong>，不一定是繼承的權重。</li>\n</ul>"
     }
    ]
   },
   {
    "title": "Knowledge Distillation（2.6～2.7）",
    "items": [
     {
      "at": "c9:6",
      "label": "Knowledge Distillation 的概念",
      "html": "<p>先訓練大的 <strong>Teacher</strong>，再讓小的 <strong>Student</strong> 學 Teacher 的輸出機率。Teacher 的輸出是 <strong>soft labels</strong>（例：[0.8, 0.15, 0.05]），除了正確答案，還包含<strong>類別之間的相似關係</strong>（「這個 1 有點像 7」），資訊比 one-hot 多，學生學得更好、更快。</p>"
     },
     {
      "at": "c9:7",
      "label": "溫度 T 與 KD 的 Loss",
      "html": "<p>softmax 前把 logits 除以 <strong>T</strong>：\\(p_i=\\exp(z_i/T)/\\sum_j\\exp(z_j/T)\\)。<strong>T 越大，分佈越平滑</strong>，小機率類別的資訊被放大；T = 1 就是一般 softmax。Loss：<strong>\\(\\alpha\\cdot\\text{CE}(y,\\ p_s)+(1-\\alpha)\\cdot T^2\\cdot\\text{KL}(p_t^{T}\\,\\|\\,p_s^{T})\\)</strong>；乘 \\(T^2\\) 是為了補償除以 T 後梯度變小。</p>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong>（講義）：logits [5, 2, 0]，T = 1 → [0.946, 0.047, 0.006]；T = 5 → [0.52, 0.29, 0.19]。</p>\n</div>"
     },
     {
      "at": "c9:8",
      "label": "KD 的種類",
      "html": "<ul>\n<li><strong>Response-based</strong>：學老師<strong>最後的輸出</strong>（soft labels），最常見。</li>\n<li><strong>Feature-based</strong>：學老師<strong>中間層的特徵圖</strong>；兩者通道數不同時用 <strong>1×1 卷積（adapter）</strong>對齊，用 <strong>MSE</strong> 比較。</li>\n<li><strong>Relation-based</strong>：學<strong>樣本之間的關係</strong>（例如兩兩樣本特徵的距離或相似度），N 個樣本要算 <strong>O(N²)</strong> 對。</li>\n</ul>"
     }
    ]
   },
   {
    "title": "Quantization（2.8～2.10）",
    "items": [
     {
      "at": "c9:9",
      "label": "量化（Quantization）",
      "html": "<p>把權重（與激活值）從 <strong>32-bit 浮點數</strong>改用較少 bit 表示，例如 <strong>8-bit 整數</strong>。好處：<strong>記憶體變 1/4</strong>、整數運算<strong>較快、較省電</strong>，適合邊緣裝置。代價：有<strong>量化誤差</strong>，bit 越少誤差越大。</p>"
     },
     {
      "at": "c9:10",
      "label": "對稱與非對稱量化",
      "html": "<ul>\n<li><strong>對稱（Symmetric）</strong>：\\(S=\\max(|x_{min}|,|x_{max}|)/(2^{b-1}-1)\\)，\\(q=\\text{round}(x/S)\\)；<strong>0 對到 0</strong>、不需要零點，計算簡單；資料偏向一邊時（例如 ReLU 後全為正）會<strong>浪費一半範圍</strong>。</li>\n<li><strong>非對稱（Asymmetric）</strong>：\\(S=(x_{max}-x_{min})/(2^b-1)\\)，<strong>零點 \\(Z=\\text{round}(q_{min}-x_{min}/S)\\)</strong>，\\(q=\\text{round}(x/S)+Z\\)；<strong>充分利用整個範圍</strong>，但多一個 Z 要算。</li>\n</ul>"
     },
     {
      "at": "c9:11",
      "label": "PTQ、QAT 與 STE",
      "html": "<ul>\n<li><strong>PTQ（Post-Training Quantization）</strong>：訓練完才量化；用一小批<strong>校正資料（calibration set）</strong>統計範圍決定 S、Z；<strong>快、不用重新訓練</strong>，但低 bit 時準確率下降較多。</li>\n<li><strong>QAT（Quantization-Aware Training）</strong>：訓練時插入<strong>假量化（fake quantization）</strong>，前向時量化再還原（例：3.14159、S = 0.1 → 31 → 3.1），讓模型適應量化誤差；<strong>準確率較好</strong>，但要重新訓練。</li>\n<li><strong>STE（Straight-Through Estimator）</strong>：round 的梯度幾乎處處為 0，無法訓練；STE 在<strong>反向傳播時把 round 當成恆等函數</strong>，梯度直接穿過（視為 1）。</li>\n</ul>"
     }
    ]
   },
   {
    "title": "其他方法（2.11～2.13）",
    "items": [
     {
      "at": "c9:12",
      "label": "Weight Clustering",
      "html": "<p>把權重分成 K 群，<strong>同一群共用一個值</strong>（群中心）；只要存<strong>碼本（codebook）</strong>（K 個值）和每個權重的<strong>群組編號</strong>（\\(\\log_2K\\) bit）。訓練時可加入 <strong>\\(\\lambda\\cdot L_{cluster}\\)</strong>，讓權重往群中心靠，聚類後誤差較小。</p>\n<div class=\"qa-plain\">\n<p><strong>🔢 例子</strong> <span class=\"tag add\">補充</span>：16 個權重、4 群 → 碼本 4 × 32 bit ＋ 編號 16 × 2 bit = 160 bit，原本 16 × 32 = 512 bit。</p>\n</div>"
     },
     {
      "at": "c9:13",
      "label": "Dynamic Computation",
      "html": "<p>依<strong>輸入的難易度或裝置資源</strong>動態調整計算量，不是每張圖都跑完整模型：</p>\n<ul>\n<li><strong>Early Exiting</strong>：中間層加分類器，<strong>信心夠高</strong>（熵低或 top-1 機率高）就提早輸出。</li>\n<li><strong>Layer Skipping（SkipNet）</strong>：用<strong>閘門（gating）</strong>決定每個輸入要跳過哪些層。</li>\n<li><strong>Dynamic Width（Slimmable Network）</strong>：同一個網路可用不同寬度執行，依資源選擇。</li>\n</ul>"
     },
     {
      "at": "c9:14",
      "label": "各種壓縮方法的比較",
      "html": "<div class=\"table-wrap\"><table>\n<thead><tr><th>方法</th><th>做什麼</th><th>需要重新訓練</th></tr></thead>\n<tbody>\n<tr><td>Pruning</td><td>移除不重要的權重／神經元</td><td>要微調</td></tr>\n<tr><td>Knowledge Distillation</td><td>小模型學大模型的輸出</td><td>要訓練學生</td></tr>\n<tr><td>Quantization</td><td>用較少 bit 表示</td><td>PTQ 不用；QAT 要</td></tr>\n<tr><td>Weight Clustering</td><td>權重共用群中心</td><td>通常要微調</td></tr>\n<tr><td>Dynamic Computation</td><td>依輸入調整計算量</td><td>要（設計時就訓練）</td></tr>\n</tbody>\n</table></div>\n<p>可以<strong>組合使用</strong>，例如先剪枝、再蒸餾補回準確率、最後量化。</p>"
     }
    ]
   }
  ]
 }
];
