export interface Word {
  id: string;
  english: string;
  vietnamese: string;
  image: string;
  category: string;
  sentence: string;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  words: Word[];
}

export const UNITS: Unit[] = [
  {
    id: 'unit7',
    title: 'Unit 7: Clothes',
    description: 'Trang phục',
    words: [
      { id: 'c1', english: 'Shirt', vietnamese: 'Áo sơ mi', image: 'https://images.unsplash.com/photo-1596755094514-f870ed4afac6?w=300&h=300&fit=crop', category: 'Clothes', sentence: 'I am wearing a blue shirt.' },
      { id: 'c2', english: 'T-shirt', vietnamese: 'Áo thun', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&h=300&fit=crop', category: 'Clothes', sentence: 'I like this red T-shirt.' },
      { id: 'c3', english: 'Dress', vietnamese: 'Váy liền', image: 'https://images.unsplash.com/photo-1539008835171-3c5224a132c0?w=300&h=300&fit=crop', category: 'Clothes', sentence: 'She has a beautiful dress.' },
      { id: 'c4', english: 'Skirt', vietnamese: 'Chân váy', image: 'https://images.unsplash.com/photo-1583496661160-fc5889a053c1?w=300&h=300&fit=crop', category: 'Clothes', sentence: 'The pink skirt is nice.' },
      { id: 'c5', english: 'Pants', vietnamese: 'Quần dài', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=300&fit=crop', category: 'Clothes', sentence: 'My pants are black.' },
      { id: 'c6', english: 'Shorts', vietnamese: 'Quần đùi', image: 'https://images.unsplash.com/photo-1591195853828-1145c5138a02?w=300&h=300&fit=crop', category: 'Clothes', sentence: 'I wear shorts in summer.' },
      { id: 'c7', english: 'Hat', vietnamese: 'Cái mũ', image: 'https://images.unsplash.com/photo-1533055640609-24b498dfd74c?w=300&h=300&fit=crop', category: 'Clothes', sentence: 'Put on your hat.' },
      { id: 'c8', english: 'Shoes', vietnamese: 'Đôi giày', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop', category: 'Clothes', sentence: 'My shoes are new.' },
    ]
  },
  {
    id: 'unit8',
    title: 'Unit 8: Sports',
    description: 'Thể thao',
    words: [
      { id: 's1', english: 'Soccer', vietnamese: 'Bóng đá', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=300&h=300&fit=crop', category: 'Sports', sentence: 'I like playing soccer.' },
      { id: 's2', english: 'Basketball', vietnamese: 'Bóng rổ', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=300&h=300&fit=crop', category: 'Sports', sentence: 'He is good at basketball.' },
      { id: 's3', english: 'Badminton', vietnamese: 'Cầu lông', image: 'https://images.unsplash.com/photo-1613918108466-292b78a8ef95?w=300&h=300&fit=crop', category: 'Sports', sentence: 'Let\'s play badminton.' },
      { id: 's4', english: 'Tennis', vietnamese: 'Quần vợt', image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=300&h=300&fit=crop', category: 'Sports', sentence: 'She plays tennis every day.' },
      { id: 's5', english: 'Swimming', vietnamese: 'Bơi lội', image: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=300&h=300&fit=crop', category: 'Sports', sentence: 'I go swimming in the pool.' },
      { id: 's6', english: 'Running', vietnamese: 'Chạy bộ', image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=300&h=300&fit=crop', category: 'Sports', sentence: 'Running is good for health.' },
      { id: 's7', english: 'Cycling', vietnamese: 'Đạp xe', image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=300&h=300&fit=crop', category: 'Sports', sentence: 'I like cycling in the park.' },
      { id: 's8', english: 'Roller-skating', vietnamese: 'Trượt patin', image: 'https://images.unsplash.com/photo-1560780552-ba54683cb273?w=300&h=300&fit=crop', category: 'Sports', sentence: 'Roller-skating is very fun.' },
    ]
  },
  {
    id: 'unit6',
    title: 'Unit 6: Toys',
    description: 'Đồ chơi',
    words: [
      { id: 't1', english: 'Robot', vietnamese: 'Người máy', image: 'https://images.unsplash.com/photo-1535378973443-e1ad14c51234?w=300&h=300&fit=crop', category: 'Toys', sentence: 'My robot can walk.' },
      { id: 't2', english: 'Doll', vietnamese: 'Búp bê', image: 'https://images.unsplash.com/photo-1558449133-d29752299793?w=300&h=300&fit=crop', category: 'Toys', sentence: 'She has a pretty doll.' },
      { id: 't3', english: 'Ball', vietnamese: 'Quả bóng', image: 'https://images.unsplash.com/photo-1580087444147-22b42a6228d8?w=300&h=300&fit=crop', category: 'Toys', sentence: 'Kick the ball to me.' },
      { id: 't4', english: 'Teddy bear', vietnamese: 'Gấu bông', image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=300&h=300&fit=crop', category: 'Toys', sentence: 'I sleep with my teddy bear.' },
      { id: 't5', english: 'Kite', vietnamese: 'Con diều', image: 'https://images.unsplash.com/photo-1508962914676-1354b11c8f6c?w=300&h=300&fit=crop', category: 'Toys', sentence: 'The kite is in the sky.' },
      { id: 't6', english: 'Plane', vietnamese: 'Máy bay', image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=300&h=300&fit=crop', category: 'Toys', sentence: 'The toy plane is fast.' },
      { id: 't7', english: 'Car', vietnamese: 'Ô tô', image: 'https://images.unsplash.com/photo-1581235720704-06d3dfa28191?w=300&h=300&fit=crop', category: 'Toys', sentence: 'I have a red toy car.' },
      { id: 't8', english: 'Train', vietnamese: 'Tàu hỏa', image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=300&h=300&fit=crop', category: 'Toys', sentence: 'The toy train is long.' },
    ]
  },
  {
    id: 'unit9',
    title: 'Unit 9: My House',
    description: 'Nhà của em',
    words: [
      { id: 'h1', english: 'Living room', vietnamese: 'Phòng khách', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop', category: 'House', sentence: 'We watch TV in the living room.' },
      { id: 'h2', english: 'Bedroom', vietnamese: 'Phòng ngủ', image: 'https://images.unsplash.com/photo-1505691938895-1758d7351168?w=300&h=300&fit=crop', category: 'House', sentence: 'I sleep in my bedroom.' },
      { id: 'h3', english: 'Kitchen', vietnamese: 'Phòng bếp', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=300&h=300&fit=crop', category: 'House', sentence: 'Mom cooks in the kitchen.' },
      { id: 'h4', english: 'Bathroom', vietnamese: 'Phòng tắm', image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=300&h=300&fit=crop', category: 'House', sentence: 'Wash your hands in the bathroom.' },
      { id: 'h5', english: 'Garden', vietnamese: 'Khu vườn', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=300&h=300&fit=crop', category: 'House', sentence: 'There are flowers in the garden.' },
      { id: 'h6', english: 'Yard', vietnamese: 'Cái sân', image: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?w=300&h=300&fit=crop', category: 'House', sentence: 'I play in the yard.' },
      { id: 'h7', english: 'House', vietnamese: 'Ngôi nhà', image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=300&h=300&fit=crop', category: 'House', sentence: 'This is my house.' },
      { id: 'h8', english: 'Apartment', vietnamese: 'Căn hộ', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=300&fit=crop', category: 'House', sentence: 'I live in an apartment.' },
    ]
  },
  {
    id: 'unit10',
    title: 'Unit 10: Food',
    description: 'Đồ ăn',
    words: [
      { id: 'f1', english: 'Onion', vietnamese: 'Hành tây', image: 'https://images.unsplash.com/photo-1580007613393-ac3f9996747b?w=300&h=300&fit=crop', category: 'Food', sentence: 'I have an onion.' },
      { id: 'f2', english: 'Tomato', vietnamese: 'Cà chua', image: 'https://images.unsplash.com/photo-1582284540020-b3d97f44b2a1?w=300&h=300&fit=crop', category: 'Food', sentence: 'The tomato is red.' },
      { id: 'f3', english: 'Egg', vietnamese: 'Quả trứng', image: 'https://images.unsplash.com/photo-1582722472747-441a23d27cbf?w=300&h=300&fit=crop', category: 'Food', sentence: 'I eat an egg for breakfast.' },
      { id: 'f4', english: 'Potato', vietnamese: 'Khoai tây', image: 'https://images.unsplash.com/photo-1528750951218-4587340bc127?w=300&h=300&fit=crop', category: 'Food', sentence: 'I like potato chips.' },
      { id: 'f5', english: 'Lime', vietnamese: 'Quả chanh xanh', image: 'https://images.unsplash.com/photo-1591921237191-2d93a2bb52f2?w=300&h=300&fit=crop', category: 'Food', sentence: 'The lime is sour.' },
      { id: 'f6', english: 'Carrot', vietnamese: 'Củ cà rốt', image: 'https://images.unsplash.com/photo-1598170845058-32b996a6842e?w=300&h=300&fit=crop', category: 'Food', sentence: 'Rabbits like carrots.' },
      { id: 'f7', english: 'Cucumber', vietnamese: 'Quả dưa chuột', image: 'https://images.unsplash.com/photo-1604977042946-ee571ef115b?w=300&h=300&fit=crop', category: 'Food', sentence: 'The cucumber is green.' },
      { id: 'f8', english: 'Mushroom', vietnamese: 'Cái nấm', image: 'https://images.unsplash.com/photo-1504413106441-4ac20ca386d6?w=300&h=300&fit=crop', category: 'Food', sentence: 'I like mushrooms on pizza.' },
      { id: 'f9', english: 'Bread', vietnamese: 'Bánh mì', image: 'https://images.unsplash.com/photo-1509440159591-ff97fd76df9e?w=300&h=300&fit=crop', category: 'Food', sentence: 'I have bread for breakfast.' },
      { id: 'f10', english: 'Milk', vietnamese: 'Sữa', image: 'https://images.unsplash.com/photo-1564419320461-78737570222c?w=300&h=300&fit=crop', category: 'Food', sentence: 'Drink your milk.' },
      { id: 'f11', english: 'Juice', vietnamese: 'Nước hoa quả', image: 'https://images.unsplash.com/photo-1613478205133-2253b42642c6?w=300&h=300&fit=crop', category: 'Food', sentence: 'I like orange juice.' },
      { id: 'f12', english: 'Water', vietnamese: 'Nước', image: 'https://images.unsplash.com/photo-1548839130-ad7227705911?w=300&h=300&fit=crop', category: 'Food', sentence: 'Drink more water.' },
    ]
  }
];
