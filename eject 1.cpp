#include <iostream>
#include <vector>
#include <string>
#include <memory>
#include <algorithm>
#include <iomanip>
#include <map>

using namespace std;

// --- Custom Exception ---
class OutOfStockException : public exception {
public:
    const char* what() const throw() {
        return "Kesalahan: Stok barang tidak mencukupi!";
    }
};

// --- Base Class (Abstraksi) ---
class Item {
protected:
    string name;
    int id;
    double price;
    int stock;

public:
    Item(string n, int i, double p, int s) : name(n), id(i), price(p), stock(s) {}
    virtual ~Item() {}

    // Pure Virtual Function untuk Polymorphism
    virtual void displayInfo() const = 0;

    // Getters
    int getId() const { return id; }
    string getName() const { return name; }
    double getPrice() const { return price; }
    int getStock() const { return stock; }

    void reduceStock(int qty) {
        if (qty > stock) throw OutOfStockException();
        stock -= qty;
    }
};

// --- Derived Class (Inheritance) ---
class Electronic : public Item {
private:
    int warrantyMonths;
public:
    Electronic(string n, int i, double p, int s, int w) 
        : Item(n, i, p, s), warrantyMonths(w) {}

    void displayInfo() const override {
        cout << "[Electronic] ID: " << id << " | " << left << setw(15) << name 
             << " | Harga: $" << setw(8) << price << " | Stok: " << stock 
             << " | Garansi: " << warrantyMonths << " bln" << endl;
    }
};

// --- Template Class untuk Transaksi ---
template <typename T>
class Transaction {
private:
    vector<pair<shared_ptr<T>, int>> cart;
    double totalRevenue = 0;

public:
    void addToCart(shared_ptr<T> item, int qty) {
        try {
            item->reduceStock(qty);
            cart.push_back({item, qty});
            totalRevenue += item->getPrice() * qty;
            cout << "Berhasil menambahkan " << qty << " unit " << item->getName() << endl;
        } catch (const OutOfStockException& e) {
            cout << e.what() << " Gagal membeli " << item->getName() << endl;
        }
    }

    void showReceipt() {
        cout << "\n========== STRUK PEMBELIAN ==========" << endl;
        for (auto const& [item, qty] : cart) {
            cout << item->getName() << " x" << qty << " = $" << (item->getPrice() * qty) << endl;
        }
        cout << "-------------------------------------" << endl;
        cout << "TOTAL BAYAR: $" << totalRevenue << endl;
        cout << "=====================================\n" << endl;
    }
};

// --- Main Engine ---
class InventoryManager {
private:
    map<int, shared_ptr<Item>> database;

public:
    void addItem(shared_ptr<Item> item) {
        database[item->getId()] = item;
    }

    void showAllItems() {
        cout << "\nDAFTAR INVENTARIS BARANG:" << endl;
        for (auto const& [id, item] : database) {
            item->displayInfo();
        }
        cout << endl;
    }

    shared_ptr<Item> findItem(int id) {
        if (database.find(id) != database.end()) {
            return database[id];
        }
        return nullptr;
    }
};

int main() {
    InventoryManager manager;
    Transaction<Item> posSystem;

    // Inisialisasi Data
    manager.addItem(make_shared<Electronic>("MacBook Pro", 101, 1999.99, 5, 12));
    manager.addItem(make_shared<Electronic>("iPhone 15", 102, 999.00, 10, 24));
    manager.addItem(make_shared<Electronic>("Sony WH-1000XM5", 103, 349.50, 2, 12));

    int choice, selectedId, quantity;

    while (true) {
        cout << "1. Lihat Barang | 2. Beli Barang | 3. Cetak Struk | 4. Keluar" << endl;
        cout << "Pilih menu: ";
        cin >> choice;

        if (choice == 1) {
            manager.showAllItems();
        } 
        else if (choice == 2) {
            cout << "Masukkan ID Barang: "; cin >> selectedId;
            cout << "Jumlah: "; cin >> quantity;

            auto item = manager.findItem(selectedId);
            if (item) {
                posSystem.addToCart(item, quantity);
            } else {
                cout << "Barang tidak ditemukan!" << endl;
            }
        } 
        else if (choice == 3) {
            posSystem.showReceipt();
        } 
        else if (choice == 4) {
            break;
        }
        else {
            cout << "Input tidak valid!" << endl;
        }
    }

    cout << "Program selesai. Sampai jumpa!" << endl;
    return 0;
}