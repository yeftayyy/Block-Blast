#include <iostream>
using namespace std;

int main() {
    // 1. Inisialisasi array dengan angka acak
    int data[] = {64, 34, 25, 12, 22};
    int n = 5; // Jumlah elemen dalam array

    cout << "Data sebelum diurutkan: ";
    for (int i = 0; i < n; i++) {
        cout << data[i] << " ";
    }
    cout << endl;

    // 2. Proses Bubble Sort
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            // Jika elemen sebelah kiri lebih besar dari sebelah kanan, tukar posisi
            if (data[j] > data[j + 1]) {
                int temp = data[j];
                data[j] = data[j + 1];
                data[j + 1] = temp;
            }
        }
    }

    // 3. Menampilkan hasil akhir
    cout << "Data setelah diurutkan: ";
    for (int i = 0; i < n; i++) {
        cout << data[i] << " ";
    }
    cout << endl;

    return 0;
}