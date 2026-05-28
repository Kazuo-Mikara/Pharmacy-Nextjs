-- CreateTable
CREATE TABLE "cart" (
    "id" SERIAL NOT NULL,
    "username" VARCHAR(800) NOT NULL,
    "pid" INTEGER NOT NULL,
    "product_name" VARCHAR(100) NOT NULL,
    "price" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "total_price" INTEGER NOT NULL,
    "product_image" VARCHAR(255) NOT NULL,

    CONSTRAINT "cart_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "discounts" (
    "id" SERIAL NOT NULL,
    "discount_name" VARCHAR(50),
    "discount_percent" DECIMAL(5,2),
    "status" VARCHAR(255) NOT NULL,

    CONSTRAINT "discounts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "medicine" (
    "Brand_Name" VARCHAR(255) NOT NULL,
    "Packing_Size" VARCHAR(255) NOT NULL,
    "Price" INTEGER NOT NULL,
    "Bonus" VARCHAR(255) NOT NULL,
    "Expiry_Date" VARCHAR(255) NOT NULL,
    "indication" VARCHAR(800) NOT NULL,
    "manufacturer" VARCHAR(100) NOT NULL,
    "country" VARCHAR(100) NOT NULL,
    "image_name" VARCHAR(255) NOT NULL,
    "quantity" INTEGER NOT NULL,

    CONSTRAINT "medicine_pkey" PRIMARY KEY ("Brand_Name","Packing_Size","Price")
);

-- CreateTable
CREATE TABLE "price_list" (
    "id" SERIAL NOT NULL,
    "Brand_Name" VARCHAR(255) NOT NULL,
    "Packing_Size" VARCHAR(255) NOT NULL,
    "Price" INTEGER NOT NULL,
    "Bonus" VARCHAR(255) NOT NULL,
    "Expiry_Date" VARCHAR(255) NOT NULL,

    CONSTRAINT "price_list_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_admin" (
    "id" SERIAL NOT NULL,
    "gmail" VARCHAR(40) NOT NULL,
    "username" VARCHAR(40) NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "usertype" VARCHAR(255) NOT NULL,

    CONSTRAINT "tbl_admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_category" (
    "CategoryID" SERIAL NOT NULL,
    "CategoryName" VARCHAR(255) NOT NULL,

    CONSTRAINT "tbl_category_pkey" PRIMARY KEY ("CategoryID")
);

-- CreateTable
CREATE TABLE "tbl_medicine" (
    "id" SERIAL NOT NULL,
    "product_name" VARCHAR(100) NOT NULL,
    "price" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "manufacturer" VARCHAR(100) NOT NULL,
    "country" VARCHAR(100) NOT NULL,
    "image_name" VARCHAR(255) NOT NULL,
    "indication" VARCHAR(800) NOT NULL,
    "category" VARCHAR(255),
    "packaging" VARCHAR(100) NOT NULL,
    "Bonus" VARCHAR(255) NOT NULL DEFAULT '-',
    "Expiry_Date" VARCHAR(255) NOT NULL DEFAULT '-',

    CONSTRAINT "tbl_medicine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_order" (
    "id" SERIAL NOT NULL,
    "order_number" VARCHAR(800) NOT NULL,
    "quantity" INTEGER NOT NULL,
    "total_products" VARCHAR(1000) NOT NULL,
    "total_price" INTEGER NOT NULL,
    "order_date" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "order_status" VARCHAR(40) NOT NULL,
    "username" VARCHAR(255) NOT NULL,
    "payment_method" VARCHAR(255) NOT NULL,
    "payment_image" VARCHAR(500) NOT NULL,
    "customer_name" VARCHAR(255) NOT NULL,
    "customer_gmail" VARCHAR(500) NOT NULL,
    "customer_contact" VARCHAR(500) NOT NULL,
    "customer_address" VARCHAR(500) NOT NULL,
    "order_notes" VARCHAR(800),

    CONSTRAINT "tbl_order_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_payment" (
    "id" SERIAL NOT NULL,
    "order_number" INTEGER NOT NULL,
    "payment_number" INTEGER NOT NULL,
    "customer_name" VARCHAR(800) NOT NULL,
    "delivery_status" VARCHAR(800) NOT NULL,
    "payment_image" VARCHAR(255) NOT NULL,

    CONSTRAINT "tbl_payment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_user" (
    "id" SERIAL NOT NULL,
    "username" VARCHAR(255),
    "password" VARCHAR(255) NOT NULL,
    "gmail" VARCHAR(255) NOT NULL,
    "delivery_status" VARCHAR(255),

    CONSTRAINT "tbl_user_pkey" PRIMARY KEY ("id")
);
