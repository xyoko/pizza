import { useCart } from '@/context/cart-context';
import { Link } from 'react-router-dom';

type CartItemSummary = {
  title: string;
  quantity: number;
  selectedSize: string;
  selectedCrust: string;
  price: number;
};

function buildOrderPdf(cartItems: CartItemSummary[], cartTotal: number) {
  const escapePdfText = (text: string) =>
    text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  const lines = [
    'Заказ Pizza',
    '',
    'Состав заказа:',
    ...cartItems.map((item) => `${item.title} — ${item.quantity} × ${item.price} ₽ (${item.selectedSize}, ${item.selectedCrust})`),
    '',
    `Итого: ${cartTotal} ₽`,
  ];

  const contentStream = lines
    .map((line, index) => `BT /F1 12 Tf 50 ${760 - index * 14} Td (${escapePdfText(line)}) Tj ET`)
    .join('\n');

  const objects: string[] = [];
  const objectBodies = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];

  objectBodies.forEach((body, index) => {
    const object = `${index + 1} 0 obj\n${body}\nendobj\n`;
    offsets.push(pdf.length);
    pdf += object;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objectBodies.length + 1}\n`;
  pdf += '0000000000 65535 f \n';

  offsets.forEach((offset) => {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  });

  pdf += `trailer\n<< /Size ${objectBodies.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export default function CartPage() {
  const { cartItems, cartCount, cartTotal, updateItemQuantity } = useCart();

  const handleCheckout = () => {
    const pdfBlob = buildOrderPdf(cartItems, cartTotal);
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl, '_blank');
    setTimeout(() => URL.revokeObjectURL(pdfUrl), 10000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto min-w-0 flex max-w-6xl flex-col gap-6 px-6 py-8">

        <div className="rounded-[40px] bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold">Корзина пуста</h1>
          <p className="mt-3 text-gray-500">Добавьте пиццу в корзину, чтобы увидеть заказ здесь.</p>
        </div>
        <Link to="/home" className="inline-flex items-center justify-center rounded-full bg-orange-600 px-8 py-4 text-white transition hover:bg-orange-700">
          Вернуться на главную
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto min-w-0 flex max-w-6xl flex-col gap-6 px-6 py-8">
      <div className="flex flex-col gap-2 rounded-[40px] bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Корзина</h1>
            <p className="text-sm text-gray-500">Проверьте свои товары перед оформлением</p>
          </div>
          <div className="rounded-full bg-orange-100 px-4 py-2 text-orange-700">
            {cartCount} товар{cartCount === 1 ? '' : 'а'}
          </div>
        </div>

        <div className="grid gap-4 pt-4">
          {cartItems.map((item) => (
            <div key={item.key} className="flex flex-col gap-4 rounded-3xl border border-gray-200 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="h-24 w-24 overflow-hidden rounded-3xl bg-white p-3 shadow-sm">
                  <img src={item.img} alt={item.title} className="h-full w-full object-contain" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">{item.title}</h2>
                  <p className="text-sm text-gray-500">{item.selectedCrust}, {item.selectedSize}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:items-end">
                <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm text-gray-600 shadow-sm">
                  <button
                    onClick={() => updateItemQuantity(item.key, -1)}
                    className="rounded-full border border-gray-200 px-3 py-1"
                  >
                    -
                  </button>
                  <span className="min-w-6 text-center font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => updateItemQuantity(item.key, 1)}
                    className="rounded-full border border-gray-200 px-3 py-1"
                  >
                    +
                  </button>
                </div>
                <span className="text-lg font-bold">{item.price * item.quantity} ₽</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-[40px] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm text-gray-500">Итого</p>
          <h2 className="text-2xl font-bold">{cartTotal} ₽</h2>
        </div>
        <button
          onClick={handleCheckout}
          className="inline-flex items-center justify-center rounded-full bg-orange-600 px-8 py-4 text-white transition hover:bg-orange-700"
        >
          Оформить заказ
        </button>
      </div>
    </div>
  );
}
