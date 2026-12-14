// 從各章「❓ 問答閱讀筆記」（<div class="qa">）抽出內容整理，產生 chapters/exam-content.js 給考題頁使用
// 用法：node tools/build-exam-content.js（改了任何一章的問答閱讀筆記後重跑）
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
// 每個 qa-item 在考題頁顯示的內容標題（依各章問答閱讀筆記的順序）
const LABELS = {
  c1: ['機器學習（ML）與深度學習（DL）', '支持向量機（SVM）', '核技巧（Kernel Trick）', 'K 最近鄰（KNN）', '主成分分析（PCA）',
    '激活函數（Activation Function）', '損失函數（Loss Function）', '梯度下降（Gradient Descent）與學習率（Learning Rate）', '優化器（Optimizer）'],
  c2: ['濾波器是特徵偵測器', '卷積（Convolution）與特徵圖（Feature Map）', '垂直邊緣偵測器', '彩色圖（RGB）的卷積',
    '卷積層的超參數', 'Padding', 'Stride', '輸出尺寸計算', 'ReLU', 'Pooling',
    '全連接層（Fully Connected Layer）', '參數量計算', '參數（Parameter）與超參數（Hyperparameter）', 'CNN 比全連接網路有效的原因'],
  c3: ['Training／Validation／Test', 'Loss、Accuracy 曲線與混淆矩陣（Confusion Matrix）', 'Precision、Recall、Accuracy',
    '過度擬合（Overfitting）', 'L1 與 L2 正則化', 'Dropout', 'Early Stopping', 'Batch Normalization（BN）',
    '資料擴增（Data Augmentation）', '遮擋類：CutOut、Random Erasing、Hide-and-Seek、GridMask',
    '混合與組合類：MixUp、CutMix、Copy-Paste、Mosaic', 'Adaptive Data Augmentation 與 Targeted Data Generation'],
  c4: ['參數量與運算量', 'VGGNet 的設計與優缺點', 'VGG 全部用 3×3 的原因', '梯度消失與梯度爆炸', 'ResNet 與殘差連接', 'ResNet 的優缺點',
    'Inception 的核心想法', '1×1 卷積（瓶頸層 Bottleneck Layer）', '輔助分類器與 Inception 的優缺點', 'Global Average Pooling（GAP）',
    '計算成本與訓練效率', 'SqueezeNet 的目標與設計策略', 'Fire module 與 SqueezeNet 的缺點',
    'Depthwise Separable Convolution', 'MobileNet 的超參數 α、ρ', 'MobileNet 的優缺點', '各模型要解決的問題'],
  'c4-2': ['DenseNet', 'ResNet 的限制與 DenseNet 的改進', 'Dense Block 與增長率 k', 'Dense Block 組成層的順序',
    'DenseNet-B 的 Bottleneck Layer', '過渡層（Transition Layer）與 DenseNet-BC', 'DenseNet 省參數的原因', 'DenseNet 的優缺點', 'ResNet 與 DenseNet 的比較'],
  c5: ['遷移學習（Transfer Learning）', '特徵提取（Feature Extraction）', '微調（Fine-tuning）', '先凍結再解凍的原因',
    'Full Fine-tuning', 'Partial／Selective 與 Last-k Fine-tuning', 'PEFT', 'LoRA', 'Regularized Fine-tuning 與 L2-SP'],
  // 期末範圍
  c6: ['物件偵測與影像分類的差異', 'Two-Stage 與 One-Stage 偵測器', 'IoU（Intersection over Union）', 'NMS（Non-Maximum Suppression）',
    'TP、FP、FN（沒有 TN）', 'Precision、Recall 與信心分數門檻', 'AP、mAP、AP@0.5、AP@[.5:.95]', 'COCO 資料集',
    'R-CNN 的流程與 Selective Search', 'R-CNN 用 SVM 的原因', 'R-CNN 的位置精修（邊界框回歸）', 'R-CNN 的缺點',
    'Fast R-CNN 與 ROI Pooling', 'Faster R-CNN 的 RPN 與 Anchor'],
  'c6-2': ['YOLO 的核心想法', 'YOLO v1 的輸出 7×7×30', 'YOLO 得到偵測結果的方式', 'YOLO 的正負樣本與 Loss', 'YOLO v1 的優點與限制',
    'SSD 的結構與多尺度預測', 'SSD 的 Default Box 與偵測頭', 'SSD 的訓練與 Hard Negative Mining',
    'YOLOv3 的三項改進', 'YOLOv3 的 Anchor 與輸出維度', 'EfficientDet 與 BiFPN', 'EfficientDet 在 GPU 上的速度',
    'Self-attention 與 RNN／LSTM', 'ViT 的輸入', 'ViT 與 CNN 的比較', 'DETR 的架構與 Object Queries', 'DETR 與匈牙利演算法', 'DETR 的優缺點'],
  c7: ['影像分割與像素分群', '語意分割與 Encoder-Decoder', '語意分割與實例分割', 'FCN（Fully Convolutional Network）',
    'Transposed Convolution 與棋盤狀紋路', 'FCN-16s、FCN-8s', 'U-Net', 'SegNet', 'Mask R-CNN', 'RoIAlign',
    'Pixel Accuracy、IoU、mIoU、Dice', '四種分割模型的比較'],
  c8: ['Autoencoder（AE）的架構與訓練', 'AE 的應用', 'AE 的限制', 'AE 不能生成新圖與 VAE 的解法', 'VAE 的編碼器與重參數化',
    'VAE 的損失函數', 'VAE 的缺點', 'GAN 的組成', 'GAN 的損失函數', 'GAN 的訓練流程與停止時機', 'GAN 的挑戰與模式崩潰',
    'GAN 的應用', 'Diffusion 的 Forward 與 Reverse Process', 'Diffusion 的網路架構', 'Latent Diffusion Model（LDM）',
    'VAE、GAN、Diffusion 的比較'],
  c9: ['為什麼需要網路壓縮', 'Network Pruning 的流程', 'Weight Pruning 與 Neuron Pruning', 'APoZ', '彩券假說（Lottery Ticket Hypothesis）',
    'Knowledge Distillation 的概念', '溫度 T 與 KD 的 Loss', 'KD 的種類', '量化（Quantization）', '對稱與非對稱量化',
    'PTQ、QAT 與 STE', 'Weight Clustering', 'Dynamic Computation', '各種壓縮方法的比較'],
};
const TITLES = { c1: 'C1 視覺機器學習模型', c2: 'C2 卷積神經網路（CNN）', c3: 'C3 模型品質與改進',
  c4: 'C4 進階影像視覺模型（Part 1）', 'c4-2': 'C4-2 進階影像視覺模型（Part 2）：DenseNet', c5: 'C5 遷移學習與微調',
  c6: 'C6 物件偵測（Part 1）', 'c6-2': 'C6-2 物件偵測（Part 2）', c7: 'C7 影像分割',
  c8: 'C8 生成模型：AE、VAE、GAN 與 Diffusion', c9: 'C9 網路壓縮' };

const out = [];
for (const id of Object.keys(LABELS)) {
  const html = fs.readFileSync(path.join(root, 'chapters', id + '.html'), 'utf8');
  const start = html.indexOf('<div class="qa">');
  const end = html.indexOf('<h2 id="summary"', start);
  if (start < 0 || end < 0) throw new Error(id + '：找不到問答閱讀筆記');
  const qa = html.slice(start, end);
  const groups = [];
  let n = 0;
  const re = /<h4>([\s\S]*?)<\/h4>|<details class="qa-item"><summary>[\s\S]*?<\/summary><div>([\s\S]*?)<\/div><\/details>/g;
  for (let m; (m = re.exec(qa));) {
    if (m[1] != null) { groups.push({ title: m[1].trim(), items: [] }); continue; }
    const label = LABELS[id][n];
    if (!label) throw new Error(`${id}：問答閱讀筆記有 ${n + 1} 題以上，LABELS 不夠`);
    n += 1;
    const body = m[2].split('\n').map((l) => l.trim()).filter(Boolean).join('\n');
    groups[groups.length - 1].items.push({ at: `${id}:${n}`, label, html: body });
  }
  if (n !== LABELS[id].length) throw new Error(`${id}：問答閱讀筆記有 ${n} 題，LABELS 有 ${LABELS[id].length} 個`);
  out.push({ id, ch: id.replace(/-\d+$/, ''), title: TITLES[id], groups });
}

const js = '/* 考題頁的內容整理：由 tools/build-exam-content.js 從各章「❓ 問答閱讀筆記」產生，不要手改 */\n'
  + 'window.EXAM_CONTENT = ' + JSON.stringify(out, null, 1) + ';\n';
fs.writeFileSync(path.join(root, 'chapters', 'exam-content.js'), js);
console.log('chapters/exam-content.js：' + out.map((c) => `${c.id} ${c.groups.reduce((s, g) => s + g.items.length, 0)}`).join('、'));
