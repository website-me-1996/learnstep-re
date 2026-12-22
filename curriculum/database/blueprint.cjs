const modules = [
  {
    id: "phase-0-foundations",
    title: "المرحلة 0: البداية من الواقع والبيانات",
    description: "نبني صورة أولية للبيانات وقواعد البيانات ونجرب قراءة استعلام صغير قبل الدخول في التصميم.",
    icon: "🧭",
    lessons: [
      "ما البيانات التي نحتاج حفظها؟",
      "النظام والبرنامج وواجهة المستخدم وقاعدة البيانات",
      "لماذا لا تكفي الملفات العادية لكل نظام؟",
      "DBMS وSQL وPostgreSQL وSQLite",
      "الصف والعمود والقيمة والسجل",
      "قراءة جدول واقعي دون كتابة استعلام معقد",
      "أنواع البيانات وجودة البيانات",
      "أول SELECT قابل للملاحظة"
    ]
  },
  {
    id: "phase-1-data-thinking",
    title: "المرحلة 1: التفكير في البيانات قبل الجداول",
    description: "نلاحظ الهوية والتكرار والقيم المفقودة والبيانات الخام والمعلومات المحسوبة في أمثلة يومية.",
    icon: "🔎",
    lessons: [
      "البيانات الخام والمعلومة المحسوبة",
      "القيمة المفقودة ليست دائمًا صفرًا",
      "التكرار والتعارض في سجل واحد",
      "الهوية: كيف نعرف السجل نفسه؟",
      "المعرف الطبيعي والمُعرّف البديل",
      "اختيار نوع البيانات المناسب للمعلومة",
      "جودة البيانات من المدرسة والصيدلية والكاشير"
    ]
  },
  {
    id: "phase-2-system-analysis",
    title: "المرحلة 2: تحليل الأنظمة من الواقع",
    description: "نحوّل وصفًا واقعيًا إلى حقائق وأسئلة وقرارات يمكن أن تقود تصميم قاعدة بيانات قابلًا للاختبار.",
    icon: "🧩",
    lessons: [
      "ما النظام وما المشكلة التي يحاول حلها؟",
      "رسم حدود النظام وما يقع خارجه",
      "أصحاب المصلحة واحتياجاتهم المختلفة",
      "المستخدمون والأدوار والصلاحيات",
      "تحويل الوصف العام إلى أحداث يومية",
      "المدخلات والعمليات والمخرجات",
      "تتبع دورة حياة العملية",
      "اكتشاف الأشياء الحقيقية التي يتعامل معها النظام",
      "الشيء المهم مقابل الوصف أو القيمة",
      "المعلومات التي نسجلها عن كل شيء",
      "المعلومة الأصلية مقابل المعلومة المحسوبة",
      "استخراج قواعد العمل من الواقع",
      "قاعدة العمل والتحقق والصلاحية والإجراء",
      "الرابط المباشر والرابط غير المباشر",
      "منع العلاقات الوهمية بين عناصر الشاشة",
      "اكتشاف علاقة واحد إلى واحد",
      "اكتشاف علاقة واحد إلى متعدد",
      "اكتشاف علاقة متعدد إلى متعدد",
      "الاختيارية والإلزام في العلاقة",
      "الأحداث والمعاملات والحالات والتاريخ"
    ]
  },
  {
    id: "phase-3-database-design",
    title: "المرحلة 3: من التحليل إلى التصميم",
    description: "نحوّل الحقائق التي اكتشفناها إلى ERD ومفاتيح وقيود وقاموس بيانات ونراجع التصميم بالسيناريوهات.",
    icon: "🗺️",
    lessons: [
      "تحويل حقائق الواقع إلى ERD أولي",
      "الكيان والخاصية بعد اكتشافهما عمليًا",
      "اختيار خصائص الكيان دون تخزين زوائد",
      "حل متعدد إلى متعدد بكيان وسيط",
      "متى يصبح الكيان الوسيط سجلًا له بيانات؟",
      "الأحداث والمعاملات ككيانات تاريخية",
      "الحالة الحالية والتاريخ الكامل للسجل",
      "المفتاح الأساسي والمفتاح الأجنبي",
      "natural key وsurrogate key",
      "القيود المستخرجة من قواعد العمل",
      "تحويل ERD إلى مخطط جداول",
      "القاموس المبسط للبيانات",
      "مراجعة ERD بسيناريو طبيعي واستثناء",
      "تأثير تغير المتطلبات على التصميم"
    ]
  },
  {
    id: "phase-4-sql-basics",
    title: "المرحلة 4: SQL الأساسي ببيانات مفهومة",
    description: "نقرأ ونرشح ونرتب البيانات تدريجيًا، مع إبقاء كل استعلام مرتبطًا بسؤال منتج حقيقي.",
    icon: "⌨️",
    lessons: [
      "SELECT وتحديد الأعمدة",
      "الأسماء المستعارة لجعل النتيجة مفهومة",
      "DISTINCT ومنع تكرار العرض",
      "WHERE ومعاملات المقارنة",
      "AND وOR وNOT دون خلط الأولويات",
      "IN وBETWEEN لقوائم ومجالات واقعية",
      "LIKE وILIKE والبحث النصي",
      "NULL وIS NULL وIS NOT NULL",
      "ORDER BY وترتيب أكثر من عمود",
      "LIMIT وOFFSET وترقيم النتائج",
      "CASE لتحويل قاعدة العمل إلى نتيجة",
      "COALESCE وCAST ومعالجة القيم"
    ]
  },
  {
    id: "phase-5-reporting",
    title: "المرحلة 5: التجميع والتقارير",
    description: "نحوّل الصفوف إلى مؤشرات وتقارير يومية وشهرية دون فقدان معنى البيانات.",
    icon: "📊",
    lessons: [
      "COUNT وما الذي نعده فعلًا",
      "SUM وAVG مع القيم المفقودة",
      "MIN وMAX لاكتشاف الحدود",
      "GROUP BY من سجل إلى فئة",
      "HAVING بعد التجميع",
      "تقرير يومي وشهري بالتاريخ",
      "مؤشر عمل قابل للتفسير"
    ]
  },
  {
    id: "phase-6-relations",
    title: "المرحلة 6: العلاقات والاستعلامات متعددة الجداول",
    description: "نستخدم العلاقات التي اكتشفناها في التحليل، ونمنع التكرار الناتج عن الربط الخاطئ.",
    icon: "🔗",
    lessons: [
      "INNER JOIN والعلاقة التي يجب أن تطابق",
      "LEFT JOIN للحفاظ على الطرف غير المكتمل",
      "RIGHT وFULL JOIN ومتى نحتاجهما",
      "الربط عبر أكثر من جدول",
      "SELF JOIN والعلاقات داخل النوع نفسه",
      "CROSS JOIN ومخاطر الضرب الكارتيزي",
      "التكرار بعد JOIN وكيف نكتشف سببه",
      "EXISTS وanti join للعلاقات غير المباشرة"
    ]
  },
  {
    id: "phase-7-schema-data",
    title: "المرحلة 7: إنشاء وتعديل البيانات بأمان",
    description: "نبني الجداول والقيود وندير البيانات، مع التمييز بين مسؤولية التطبيق ومسؤولية قاعدة البيانات.",
    icon: "🛠️",
    lessons: [
      "CREATE SCHEMA وCREATE TABLE",
      "أنواع PostgreSQL وفرق SQLite المهم",
      "PRIMARY KEY وNOT NULL",
      "UNIQUE وCHECK",
      "DEFAULT والوقت الذي يضيفه الخادم",
      "FOREIGN KEY والتكامل المرجعي",
      "ON DELETE RESTRICT وCASCADE",
      "INSERT وseed data متسقة",
      "UPDATE الآمن وRETURNING",
      "DELETE وsoft delete وALTER TABLE"
    ]
  },
  {
    id: "phase-8-advanced-sql",
    title: "المرحلة 8: الاستعلامات المتقدمة",
    description: "نقسم الاستعلامات المعقدة إلى مراحل قابلة للفهم ونحلل الزمن والترتيب والهياكل الشجرية.",
    icon: "🧠",
    lessons: [
      "الاستعلام الفرعي scalar",
      "IN وNOT IN مع مشكلة NULL",
      "EXISTS وNOT EXISTS",
      "الاستعلام المترابط correlated",
      "WITH CTE لتسمية خطوة التحليل",
      "WITH RECURSIVE للهيكل الشجري",
      "ROW_NUMBER وRANK وDENSE_RANK",
      "LAG وLEAD والمجاميع الجارية"
    ]
  },
  {
    id: "phase-9-normalization",
    title: "المرحلة 9: التطبيع وجودة التصميم",
    description: "نرى كيف يصنع التصميم السيئ مشاكل التحديث والإدراج والحذف، ثم نحسن التصميم بقرارات مبررة.",
    icon: "🧱",
    lessons: [
      "الاعتماديات الوظيفية من مثال واقعي",
      "1NF والقيم الذرية",
      "2NF والاعتماد على المفتاح كاملًا",
      "3NF والاعتماديات المتعدية",
      "متى يكون فك التطبيع قرارًا محسوبًا؟"
    ]
  },
  {
    id: "phase-10-transactions",
    title: "المرحلة 10: المعاملات والتزامن",
    description: "نربط أكثر من تعديل بوحدة واحدة ونحل مشاكل البيع والدفع والمخزون والتزامن.",
    icon: "🔄",
    lessons: [
      "BEGIN وCOMMIT وROLLBACK",
      "ACID كسلوك يمكن ملاحظته",
      "SAVEPOINT وإصلاح جزء من العملية",
      "lost update وسباق آخر قطعة",
      "مستويات العزل والقفل وdeadlock"
    ]
  },
  {
    id: "phase-11-production",
    title: "المرحلة 11: الأداء والأمان وربط التطبيق",
    description: "نقيس الأداء ونحمي البيانات ونصل قاعدة البيانات بطبقات التطبيق دون خلط المسؤوليات.",
    icon: "🚀",
    lessons: [
      "الفهرس ومتى لا يستخدمه المحرك",
      "B-Tree وcomposite index والانتقائية",
      "EXPLAIN وEXPLAIN ANALYZE",
      "pagination وkeyset pagination",
      "SQL injection وparameterized queries",
      "الأدوار وleast privilege وحماية الأسرار",
      "audit logs وbackup وrestore والمigrations",
      "مسؤولية الواجهة والخادم وقاعدة البيانات",
      "DTO وvalidation وrepository بصورة مبسطة",
      "اختبار قاعدة البيانات ومعايير القبول",
      "تغيير المتطلبات ومصفوفة التتبع",
      "اختيار مشروع التخرج وخطة التسليم"
    ]
  },
  {
    id: "phase-12-capstones",
    title: "المرحلة 12: مشروعات منتجات حقيقية",
    description: "نطبق خيط التحليل والتصميم والتنفيذ والاختبار على الصيدلية والكاشير والمدرسة.",
    icon: "🏗️",
    lessons: [
      "مشروع الصيدلية: وصف المشكلة وحدود النظام",
      "مشروع الصيدلية: الدفعات والمخزون والمعاملات",
      "مشروع الصيدلية: التقارير والأمان والاختبارات",
      "مشروع POS: جلسة الكاشير والفاتورة والدفع",
      "مشروع POS: التزامن والمرتجعات وسجل المراجعة",
      "مشروع المدرسة: التسجيل والفصول والسنوات",
      "مشروع المدرسة: الحضور والدرجات والتاريخ",
      "مشروع المدرسة: التقرير النهائي ومعايير القبول والأمان والتكامل المتقدم"
    ]
  }
];

const docs = {
  foundation: "https://www.postgresql.org/docs/current/tutorial.html",
  select: "https://www.postgresql.org/docs/current/sql-select.html",
  ddl: "https://www.postgresql.org/docs/current/ddl.html",
  queries: "https://www.postgresql.org/docs/current/queries.html",
  performance: "https://www.postgresql.org/docs/current/performance-tips.html",
  security: "https://www.postgresql.org/docs/current/client-authentication.html"
};

function slugify(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "lesson";
}

function sqlExample(title, index) {
  const t = title.toLowerCase();
  const authored = {
    7: "SELECT product_name, unit_price FROM products;", 49: "SELECT product_name, unit_price FROM products;",
    50: "SELECT Title AS BookTitle FROM Books;", 51: "SELECT DISTINCT DepartmentId FROM Students WHERE DepartmentId IS NOT NULL;",
    52: "SELECT id, product_name FROM products WHERE unit_price >= 100;", 53: "SELECT Title FROM Books WHERE Copies > 0 AND Price <= 60;",
    54: "SELECT Title FROM Books WHERE Price BETWEEN 60 AND 80;", 55: "SELECT Title FROM Books WHERE Title LIKE 'C%';",
    56: "SELECT Name FROM Students WHERE DepartmentId IS NULL;", 57: "SELECT Id, Placed FROM Orders ORDER BY Placed DESC, Id;",
    58: "SELECT Title, Price FROM Books ORDER BY Price LIMIT 2 OFFSET 2;", 59: "SELECT COUNT(*), SUM(CASE WHEN Status = 'paid' THEN 1 ELSE 0 END) FROM Orders;",
    60: "SELECT s.Name, COALESCE(d.DepartmentName, 'Unassigned') AS DepartmentName, CAST(s.Score AS TEXT) AS Score FROM Students s LEFT JOIN Departments d ON s.DepartmentId = d.Id;",
    61: "SELECT category_id, COUNT(*) AS item_count, SUM(unit_price) AS total_value FROM products GROUP BY category_id HAVING COUNT(*) >= 2;",
    62: "SELECT SUM(Quantity) FROM Orders WHERE Status = 'paid';", 63: "SELECT MAX(Price) - MIN(Price) FROM Products;",
    64: "SELECT category_id, COUNT(*) AS item_count, SUM(unit_price) AS total_value FROM products GROUP BY category_id HAVING COUNT(*) >= 2;",
    65: "SELECT DepartmentId, COUNT(*) AS Total FROM Students WHERE DepartmentId IS NOT NULL GROUP BY DepartmentId HAVING COUNT(*) >= 2;",
    66: "SELECT Placed, COUNT(*) AS Total FROM Orders GROUP BY Placed ORDER BY Placed;", 67: "SELECT Status, COUNT(*) FROM Orders GROUP BY Status;",
    68: "SELECT p.product_name, c.name FROM products p JOIN categories c ON c.id = p.category_id;",
    69: "SELECT s.Name, d.DepartmentName FROM Students s LEFT JOIN Departments d ON s.DepartmentId = d.Id;",
    70: "SELECT s.Name, d.DepartmentName FROM Students s FULL OUTER JOIN Departments d ON s.DepartmentId = d.Id;",
    71: "SELECT c.Name, p.Name, o.Quantity FROM Orders o JOIN Customers c ON c.Id = o.CustomerId JOIN Products p ON p.Id = o.ProductId WHERE o.Id = 4;",
    72: "SELECT e.Name, m.Name FROM Staff e JOIN Staff m ON e.ManagerId = m.Id;", 73: "SELECT r.Name, s.Period FROM Rooms r CROSS JOIN Shifts s;",
    74: "SELECT o.Id, p.Name FROM Orders o JOIN Products p ON o.ProductId = p.Id;", 75: "SELECT p.Name FROM Products p WHERE NOT EXISTS (SELECT 1 FROM Orders o WHERE o.ProductId = p.Id AND o.Status = 'paid');",
    76: "CREATE TABLE products (id bigint PRIMARY KEY, product_name text NOT NULL);", 78: "CREATE TABLE products (id bigint PRIMARY KEY, product_name text NOT NULL);",
    79: "CREATE TABLE Coupons(Code TEXT UNIQUE);", 80: "CREATE TABLE Shipments(Status TEXT DEFAULT 'pending');", 81: "CREATE TABLE Reviews(ProductId INTEGER REFERENCES Products(Id));",
    83: "INSERT INTO products (id, product_name) VALUES (1, 'Notebook');",
    84: "UPDATE products SET product_name = 'Notebook Pro' WHERE id = 1 RETURNING id, product_name;", 85: "DELETE FROM Orders WHERE Status = 'cancelled';",
    86: "SELECT Name FROM Products WHERE Price > (SELECT AVG(Price) FROM Products);", 87: "SELECT DepartmentName FROM Departments WHERE Id NOT IN (SELECT DepartmentId FROM Students WHERE DepartmentId IS NOT NULL);",
    88: "SELECT c.Name FROM Customers c WHERE EXISTS (SELECT 1 FROM Orders o WHERE o.CustomerId = c.Id AND o.Status = 'paid');",
    89: "SELECT p.Category, p.Name FROM Products p WHERE p.Price = (SELECT MAX(q.Price) FROM Products q WHERE q.Category = p.Category);",
    90: "WITH Paid AS (SELECT Quantity FROM Orders WHERE Status = 'paid') SELECT SUM(Quantity) FROM Paid;",
    91: "WITH RECURSIVE tree AS (SELECT id, parent_id, name FROM departments WHERE parent_id IS NULL UNION ALL SELECT d.id, d.parent_id, d.name FROM departments d JOIN tree t ON d.parent_id = t.id) SELECT name FROM tree ORDER BY id;",
    92: "SELECT product_id, sold_at, ROW_NUMBER() OVER (PARTITION BY product_id ORDER BY sold_at) AS position, LAG(sold_at) OVER (PARTITION BY product_id ORDER BY sold_at) AS previous_sale FROM sales;",
    93: "SELECT Id, LAG(Quantity) OVER (ORDER BY Id) FROM Orders;", 99: "BEGIN;\nUPDATE stock SET quantity = quantity - 1 WHERE product_id = 1 AND quantity > 0;\nCOMMIT;",
    100: "BEGIN;\nUPDATE stock SET quantity = quantity - 1 WHERE product_id = 1 AND quantity > 0;\nCOMMIT;",
    105: "CREATE INDEX PriceLookup ON Products(Price);", 107: "SELECT Id, Placed FROM Orders WHERE Id > 2 ORDER BY Id LIMIT 2;"
  };
  if (authored[index]) return authored[index];
  if (t.includes("select") || t.includes("الأعمدة")) return "SELECT product_name, unit_price FROM products;";
  if (t.includes("where") || t.includes("comparison") || t.includes("المقارنة")) return "SELECT id, product_name FROM products WHERE unit_price >= 100;";
  if (t.includes("and") || t.includes("or") || t.includes("not") || t.includes("المنطق")) return "SELECT id, product_name FROM products WHERE active = TRUE AND (unit_price >= 100 OR category_id = 2);";
  if (t.includes("in") || t.includes("between") || t.includes("like") || t.includes("المجال")) return "SELECT customer_name FROM customers WHERE country IN ('Saudi Arabia', 'Egypt') AND credit_limit BETWEEN 1000 AND 5000 AND customer_name LIKE 'a%';";
  if (t.includes("null") || t.includes("القيم المجهولة")) return "SELECT id, customer_name FROM customers WHERE phone IS NULL;";
  if (t.includes("order") || t.includes("ترتيب")) return "SELECT id, product_name, unit_price FROM products ORDER BY unit_price DESC, product_name ASC;";
  if (t.includes("limit") || t.includes("offset") || t.includes("صفحات")) return "SELECT id, product_name FROM products ORDER BY id LIMIT 20 OFFSET 40;";
  if (t.includes("case")) return "SELECT product_name, CASE WHEN unit_price >= 100 THEN 'مرتفع' ELSE 'عادي' END AS price_band FROM products;";
  if (t.includes("coalesce") || t.includes("cast")) return "SELECT customer_name, COALESCE(phone, 'غير مسجل') AS phone, CAST(credit_limit AS numeric) FROM customers;";
  if (t.includes("join") || t.includes("العلاقة") || t.includes("الربط")) return "SELECT p.product_name, c.name AS category_name FROM products p INNER JOIN categories c ON c.id = p.category_id;";
  if (t.includes("union")) return "SELECT email FROM customers UNION ALL SELECT email FROM suppliers;";
  if (t.includes("count") || t.includes("sum") || t.includes("avg") || t.includes("min") || t.includes("max") || t.includes("group") || t.includes("having") || t.includes("تقرير")) return "SELECT category_id, COUNT(*) AS item_count, SUM(unit_price) AS total_value FROM products GROUP BY category_id HAVING COUNT(*) >= 2;";
  if (t.includes("create") || t.includes("table") || t.includes("primary") || t.includes("schema") || t.includes("الكيان")) return "CREATE TABLE products (id bigint PRIMARY KEY, product_name text NOT NULL);";
  if (t.includes("not null") || t.includes("default") || t.includes("unique") || t.includes("check") || t.includes("foreign") || t.includes("reference") || t.includes("delete")) return "CREATE TABLE orders (id bigint PRIMARY KEY, customer_id bigint NOT NULL REFERENCES customers(id), total numeric CHECK (total >= 0));";
  if (t.includes("insert") || t.includes("seed")) return "INSERT INTO products (id, product_name, unit_price) VALUES (1, 'Notebook', 12.50);";
  if (t.includes("update")) return "UPDATE products SET unit_price = 15 WHERE id = 1 RETURNING id, unit_price;";
  if (t.includes("alter")) return "ALTER TABLE products ADD COLUMN sku text UNIQUE;";
  if (t.includes("scalar") || t.includes("subquer") || t.includes("in &") || t.includes("exists") || t.includes("correlated")) return "SELECT c.id, c.customer_name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);";
  if (t.includes("with") || t.includes("cte")) return "WITH recent_orders AS (SELECT customer_id, total FROM orders WHERE created_at >= CURRENT_DATE - INTERVAL '30 days') SELECT customer_id, SUM(total) AS total FROM recent_orders GROUP BY customer_id;";
  if (t.includes("recursive") || t.includes("tree")) return "WITH RECURSIVE tree AS (SELECT id, parent_id, name FROM departments WHERE parent_id IS NULL UNION ALL SELECT d.id, d.parent_id, d.name FROM departments d JOIN tree t ON d.parent_id = t.id) SELECT * FROM tree;";
  if (t.includes("window") || t.includes("row_number") || t.includes("lag") || t.includes("rank")) return "SELECT product_id, sold_at, ROW_NUMBER() OVER (PARTITION BY product_id ORDER BY sold_at) AS position, LAG(sold_at) OVER (PARTITION BY product_id ORDER BY sold_at) AS previous_sale FROM sales;";
  if (t.includes("1nf") || t.includes("2nf") || t.includes("3nf") || t.includes("normal") || t.includes("التطبيع") || t.includes("الاعتماد")) return "CREATE TABLE product_categories (product_id bigint REFERENCES products(id), category_id bigint REFERENCES categories(id), PRIMARY KEY (product_id, category_id));";
  if (t.includes("transaction") || t.includes("begin") || t.includes("acid") || t.includes("concurr") || t.includes("العزل") || t.includes("المعاملة")) return "BEGIN;\nUPDATE stock SET quantity = quantity - 1 WHERE product_id = 1 AND quantity > 0;\nINSERT INTO order_items (order_id, product_id, quantity) VALUES (10, 1, 1);\nCOMMIT;";
  if (t.includes("index") || t.includes("explain") || t.includes("performance") || t.includes("الفهرس")) return "EXPLAIN (ANALYZE, BUFFERS) SELECT id FROM products WHERE product_name = 'Notebook';";
  if (t.includes("injection") || t.includes("security") || t.includes("least privilege") || t.includes("الأمان")) return "SELECT id, email FROM users WHERE email = $1;";
  if (t.includes("هوية") || t.includes("المعرف") || t.includes("natural key") || t.includes("surrogate")) return "CREATE TABLE customers (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, national_id text UNIQUE NOT NULL, name text NOT NULL);";
  if (t.includes("البيانات") || t.includes("السجل") || t.includes("الصف") || t.includes("العمود")) return "SELECT id, product_name, unit_price FROM products ORDER BY id;";
  if (t.includes("صلاح") || t.includes("role") || t.includes("الأدوار")) return "CREATE TABLE user_roles (user_id bigint REFERENCES users(id), role_name text NOT NULL, PRIMARY KEY (user_id, role_name));";
  if (t.includes("المشروع") || t.includes("التسليم") || t.includes("المتطلبات") || t.includes("القبول")) return "CREATE TABLE acceptance_checks (id bigint PRIMARY KEY, scenario text NOT NULL, passed boolean NOT NULL DEFAULT FALSE);";
  return `-- قرار التصميم المرتبط بدرس «${title.replace(/--/g, "")}"\nCREATE TABLE lesson_entities (id bigint PRIMARY KEY, name text NOT NULL);`;
}

function phaseFor(module, title) {
  if (module.id === "phase-2-system-analysis") return "نسأل عن الواقع قبل اختيار الجداول: " + title;
  if (module.id === "phase-12-capstones") return "تسليم منتج حقيقي: " + title;
  return module.title + " — " + title;
}

function buildChanges(code, title, index) {
  const changes = [];
  if (/SELECT\s+[^;]+\s+FROM/i.test(code) && !/CREATE|INSERT|UPDATE|DELETE|BEGIN|EXPLAIN/i.test(code)) {
    const from = code.match(/^SELECT[\s\S]*?FROM\s+[^;]+/i)?.[0] || code.replace(/;$/, "");
    const to = from.replace(/SELECT\s+[^\n]+?\s+FROM/i, "SELECT id, product_name FROM");
    if (to !== from) changes.push({ from, to, title: "حدد الأعمدة وسؤال القراءة الفعلي" });
  }
  if (/CREATE TABLE/i.test(code)) {
    const from = code;
    const to = code.replace(/NOT NULL|CHECK \(total >= 0\)|PRIMARY KEY/g, m => m).replace(/;$/, ";");
    changes.push({ from, to, title: "ثبّت الكيان والقيد الذي يحميه" });
  }
  if (!changes.length) {
    const from = code.split("\n")[0];
    const to = code;
    changes.push({ from, to, title: `نفّذ موضوع «${title}» في ${/CREATE TABLE|ALTER TABLE/.test(code) ? "schema.sql" : "query.sql"}` });
  }
  return changes;
}

const { makeDatabaseCopy } = require("./curiosity-copy.cjs");

function lessonFrom(module, title, order) {
  const code = sqlExample(title, order);
  const changes = buildChanges(code, title, order);
  const finalCode = changes.reduce((value, change) => value.replace(change.from, change.to), code);
  const skill = module.id.replace(/^phase-/, "");
  const analysis = module.id === "phase-2-system-analysis";
  const project = module.id === "phase-12-capstones" ? title.match(/الصيدلية|POS|المدرسة/)[0] : "الصيدلية والكاشير والمدرسة";
  const curiosity = makeDatabaseCopy({ module, title, order, code, changes, project, analysis });
  const repairOptions = analysis ? [
    `إضافة علاقة أو كيان لا يطلبه سيناريو «${title}».`,
    "تغيير اسم الشاشة وحده يثبت صحة المخطط.",
    "اعتبار كل قيمة معروضة في الواجهة كيانًا مستقلًا.",
    "حذف قاعدة العمل حتى يقل عدد الجداول."
  ] : [
    `تنفيذ «${title}» دون التحقق من الصفوف أو القيود التي تتطلبها المهمة.`,
    "تغيير لون محرر SQL سيصلح البيانات تلقائيًا.",
    "إضافة JOIN حتى لو لم توجد علاقة في الواقع.",
    "إخفاء خطأ الاستعلام من الواجهة يكفي لحماية قاعدة البيانات."
  ];
  const correctOptionIndex = order % repairOptions.length;
  const correctOption = repairOptions.shift();
  repairOptions.splice(correctOptionIndex, 0, correctOption);
  const parts = curiosity.breakdown;
  const steps = changes.map(function(change, stepIndex) {
    const before = stepIndex === 0 ? code : changes.slice(0, stepIndex).reduce((value, item) => value.replace(item.from, item.to), code);
    const after = before.replace(change.from, change.to);
    const copy = curiosity.steps[stepIndex];
    return {
      id: "step-" + (stepIndex + 1),
      title: change.title,
      objective: copy.objective,
      type: "edit",
      instruction: copy.instruction,
      benefit: copy.benefit,
      from: change.from,
      to: change.to,
      expectedLine: change.to,
      errorRules: [
        { pattern: "\\bUPDATE\\b(?![\\s\\S]*\\bWHERE\\b)", flags: "i", type: "logic", message: "تأكد من وجود شرط يحدد السجلات قبل تحديث بيانات مشتركة." },
        { pattern: "=\\s*NULL|!=\\s*NULL|<>\\s*NULL", flags: "i", type: "logic", message: "NULL يحتاج IS NULL أو IS NOT NULL، لا مقارنة مساواة عادية." }
      ],
      hints: copy.hints
    };
  });
  return {
    id: "database-" + String(order + 1).padStart(3, "0") + "-" + slugify(title),
    legacyId: "database:" + order,
    order,
    module: module.id,
    phase: phaseFor(module, title),
    title,
    skill,
    duration: analysis || module.id === "phase-12-capstones" ? "25 دقيقة" : "18 دقيقة",
    level: order < 15 ? "مبتدئ" : order < 60 ? "متوسط" : "متقدم",
    summary: curiosity.summary,
    concept: curiosity.concept,
    whyUse: curiosity.whyUse,
    browserMechanics: curiosity.browserMechanics,
    documentationUrl: module.id.includes("sql") || module.id.includes("reporting") || module.id.includes("relations") ? docs.select : module.id.includes("schema") ? docs.ddl : module.id.includes("production") ? docs.performance : docs.foundation,
    file: fileForLesson(module),
    flow: "مشهد واقعي ⟶ سؤال اكتشاف ⟶ قرار صغير ⟶ تمثيل SQL ⟶ اختبار النتيجة",
    task: analysis
      ? `في ملف ${fileForLesson(module)}، راجع قرار «${title}» وحدد الكيانات والعلاقة أو القيد الذي يحقق سيناريو القبول، ثم وثّق سبب الاختيار.`
      : `في ملف ${fileForLesson(module)}، نفّذ أمر «${title}» على الجداول الفعلية، ثم تحقق من النتيجة وفق معيار القبول: لا صفوف زائدة ولا قيد مفقود.`,
    code,
    expected: finalCode,
    reference: docs.foundation,
    breakdown: parts,
    steps,
    bugRepair: {
      brokenCode: code + "\n-- خطأ محتمل: القرار لم يرتبط بقاعدة عمل واضحة",
      fixedCode: finalCode,
      question: curiosity.bugRepair.question,
      explanation: curiosity.bugRepair.explanation,
      options: repairOptions,
      correctOptionIndex
    },
    quiz: {
      question: "ما القرار الأصغر الذي يمكن اختباره الآن دون تخمين بقية النظام؟",
      options: ["القرار الموضح في خطوة الدرس", "إنشاء كل الجداول دفعة واحدة", "إضافة علاقة بلا سؤال", "تجاهل البيانات القديمة"],
      correct: 0
    },
    projectContext: project,
    prerequisites: order === 0 ? [] : ["database:" + (order - 1)],
    learningOutcomes: ["يصف المشكلة قبل اختيار الجدول", "ينفذ تعديلًا قابلًا للتحقق", "يربط القرار بأثر في منتج حقيقي"],
    commonMisconceptions: ["ليس كل اسم في الوصف جدولًا", "شكل الشاشة لا يثبت وجود علاقة", "النتيجة الصحيحة تحتاج قاعدة عمل قابلة للشرح"],
    acceptanceCriteria: analysis
      ? [`قرار «${title}» موثق في ${fileForLesson(module)}`, "العلاقات والقيود تطابق سيناريو طبيعيًا واستثناءً", "يمكن شرح سبب القرار ومراجعته دون تعديل نص وهمي"]
      : [`أمر «${title}» موجود في ${fileForLesson(module)}`, "النتيجة تطابق الصفوف أو القيود المطلوبة", "يمكن شرح سبب القرار واختباره ببيانات فعلية"]
  };
}

function fileForLesson(module) {
  return ["phase-2-system-analysis", "phase-3-database-design", "phase-7-schema-data", "phase-9-normalization"].includes(module.id)
    ? "schema.sql"
    : "query.sql";
}

function buildCurriculum() {
  const lessons = [];
  modules.forEach(function(module) { module.lessons.forEach(function(title) { lessons.push(lessonFrom(module, title, lessons.length)); }); });
  return {
    schemaVersion: "1.0.0",
    track: "database",
    title: "مسار قواعد البيانات والمنتجات الواقعية: من الصفر إلى التصميم والتنفيذ",
    description: "رحلة مترابطة تبدأ من فهم البيانات وتحليل الأنظمة، ثم تصميم ERD والجداول وكتابة SQL واختبارها، وتنتهي بمشروعات صيدلية وكاشير ومدرسة قابلة للمراجعة.",
    totalLessons: lessons.length,
    modules: Object.fromEntries(modules.map(function(module) {
      return [module.id, { id: module.id, title: module.title, description: module.description, icon: module.icon, badge: module.lessons.length + " درسًا", lessonCount: module.lessons.length }];
    })),
    lessons
  };
}

module.exports = { modules, buildCurriculum };
