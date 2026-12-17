---
title: C Crash Course
createdAt: 2026-11-08
updatedAt: 2026-11-08
category: c
summary: C Crash Course
tags: c
author: Roopesh Saravanan
image: none
---

## Read

### scanf

Using standard input:

```c
int x;
scanf("%d", &x);
```

### fopen

```c
FILE *fp = fopen("data.txt", "r");
int x;
fscanf(fp, "%d", &x);
fclose(fp);
```

### getchar, getc

```c
int c;
while ((c = getchar()) != EOF) {
    putchar(c);
}
```

### fgets

```c
char buffer[100];

if (fgets(buffer, sizeof(buffer), stdin) != NULL) {
    printf("You typed: %s", buffer);
}
```

### fread

```c
int arr[10];

FILE *fp = fopen("nums.bin", "rb");
fread(arr, sizeof(int), 10, fp);
fclose(fp);
```

### Low-level POSIX Read

```c
#include <unistd.h>
#include <fcntl.h>

int fd = open("file.txt", O_RDONLY);

char buffer[100];
ssize_t n = read(fd, buffer, sizeof(buffer));

close(fd);
```

### From Sockets

```c
char buffer[1024];
ssize_t n = recv(sockfd, buffer, sizeof(buffer), 0);
```

## Bitwise

Left shift and Right Shift

```c
int left_shift(int value, int left_shift_value) {
    return value << left_shift_value;
}

int right_shift(int value, int right_shift_value) {
    return value >> right_shift_value;
}
```

Swapping two numbers without using a temporary variable. 

```c
void swap_two_numbers_without_third_variable(int *a, int *b) {
    *a = *a ^ *b;
    *b = *a ^ *b;
    *a = *a ^ *b;
}
```

## Array

An array can be defined in the following ways:

```c
int nums[5];
int nums[5] = {1,2,3,4,5};
int nums[] = {1,2,3,4,5};
int nums[5] = {1,2,3}; // index 3 and 4 will contain garbish values 
```

Array definition in the global scope or with static keyword will be filled with zeros

```c
int global_arr[5]; // Automatically filled with 0s

void myFunction() {
    static int static_arr[5]; // Automatically filled with 0s
}
```

We can also define it to fill with zeros,

```c
int nums[5] = {0};
```

In C, arrays are not dynamic. It cannot enlarge if the size exceeds by default. To make it dynamic we need implement by using malloc.

Array size can be computed using the sizeof function.

```c
size_t length = sizeof(nums) / sizeof(nums[0]);
```

length can also be found using pointer arithmetic.

```c
size_t length = *(&nums + 1) - nums;
```

&nums is a pointer to the entire array of type int (*)[5]

The approaches to find the length of an array only works in the scope where the array is declared. When you pass an array to a function, it automatically decays into a pointer to its first element. Inside that function, sizeof will return the size of the pointer itself (typically 4 or 8 bytes).

Another thing to note about arrays when dealing with functions is that, we cannot have a return type of array, say `int nums[]` on a function. Because

## String

Strings are an character array in c. It can defined using the following ways:

```c
char str[] = "roopesh";
char str[7] = "roopesh";
char str[7] = {'r', 'o', 'o', 'p', 'e', 's', 'h', '\0'};
```

A string uses '\0' as a terminating character. In the first two lines in the above snippet will define a character array with terminating character at last. 

C also offers in-built functions for strings. Below are the common ones:
- strlen
- strcpy
- strcat
- strcmp
- strncpy
- strncat
- strncmp
- strstr

## Pointers

Pointer stores memory address of another variable.

```c
int num = 21;
int *p = &num;

printf("num: %d\n", num);
printf("p: %p\n", p);
printf("p: %p\n", &num);
printf("p: %d\n", *p);
```

& - Address of operator - will get the address of the variable
* - Dereference operator - gets an value of an address

The point to not is that if I change the value in the memory address that the pointer points to `*p = 30`, the value of num will also change.

```c    
*p = 30;
printf("num: %d\n", num);
```

Pointers are often used to let functions modify variables from outside as the function scope will be not valid once the function ends.

```c
void change(int *x) {
    *x = 100;
}

int main() {
    int a = 10;
    change(&a);
    printf("%d\n", a);
    return 0;
}
```

Another example would be swap:
```c
#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 5;
    int y = 9;
    swap(&x, &y);
    printf("x = %d\n", x);
    printf("y = %d\n", y);
    return 0;
}
```

Not that the following code is not valid as the variables gets destroyed when the function from the call stack is removed.

```
```

If we take array, the pointer to the array variable will be pointing to the memory address of the first array element. As we know array is a contiguous memory, we can iterate the pointer variable to access the other elements inside the array

```c
int nums[3] = {1,2,3};
int *p = arr;
printf("%d\n", nums[0]);
printf("%d\n", *nums);

printf("%d\n", *nums+1);
printf("%d\n", *nums+1);
```

A natural question would be here is that we don't use `int *p = &nums;` because the array name nums automatically “decays” into a pointer to its first element.

Pointer variable can also be used with dynamic memory allocation with malloc 

The following notations are the same: `arr[1]` and `*(arr+1)`

Coming to strings, how we can print character by character?

```c
#include <stdio.h>

int main() {
    char str[] = "Hello";
    char *p = str;
    while (*p != '\0') {
        printf("%c\n", *p);
        p++;
    }
    return 0;
}
```

### Double Pointer

A pointer can also be used to point a pointer.

```c
int num = 21;
int *p = &num;
int **pp = &p;
```

A good use case for double pointers can be seen in Linked List or Tree traversals. 

Consider the following example:

```c
typedef struct Node {
    int value;
    struct Node *next;
} Node;
```

In the main function we can define the head pointer like this:

```c
int main() {
    Node *head1 = NULL;
}
```

We can insert like this:

```c
int main() {
    Node *head1 = NULL;
    insert(&head1, 10);
}
```

Do you observe something? If you notice we are passing the address of the head pointer to insert function `&head`.

Here is the definition of the insert function:

```c
void insert(Node **head, int val) {
    Node *new_node = create_node(val);
    if (*head == NULL) {
        *head = new_node;
        return;
    }
    Node *current = *head;
    while(current->next != NULL) {
        current = current->next;
    }
    current->next = new_node;
}
```

We can see in the arguments that insert is accepting a double pointer `**head`. `*head` means a pointer pointing to the first node. `**head means` a pointer pointing to the pointer of the first node. Here we are using a double pointer because whenever we traverse we are modifying the head pointer.

A pointer can point to a function.

```c
int add(int a, int b) {
    return a + b;
}

int main() {
    int (*fp)(int, int) = add;
    printf("%d\n", fp(2, 3)); // 5
    return 0;
}
```

## Struct

```c
struct Person {
    char name[20];
    int age;
};

struct Person person = {25};
struct Person *p = &person;

printf("%d\n", p->age);
```

## Utility function that will be handy

Decimal to Binary

```

```

Character to Binary

```c
void charToBinary(unsigned char c, char *out) {
    for (int i = 7; i >= 0; i--) {
        *out++ = ((c >> i) & 1) ? '1' : '0';
    }
}
```

atoi (ASCII to Integer)

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    char str[] = "12345";
    int num = atoi(str);
    printf("Integer value: %d\n", num); // Output: 12345
    return 0;
}
```

Prefix to Mask

```c
uint32_t prefix_to_mask(int prefix_len) {
    if (prefix_len == 0) {
        return 0;
    }
    // 0xFFFFFFFFu means a 32-bit unsigned value where all bits are 1
    // say prefix_len is 24 then 0xFFFFFFFFu << 8
    return 0xFFFFFFFFu << (32 - prefix_len); 
}
```

Print IPv4 address

```c
void print_ipv4(uint32_t ip) {
    printf("%u.%u.%u.%u",
           (ip >> 24) & 0xFF,
           (ip >> 16) & 0xFF,
           (ip >> 8) & 0xFF,
           ip & 0xFF);
}
```

Print Binary

```c
void print_binary_uint32(uint32_t value)
{
    for (int i = 31; i >= 0; i--) {
        uint32_t bit = (value >> i) & 1;
        printf("%u", bit);

        /*
         * Print space after every 8 bits,
         * except after the last group.
         */
        if (i % 8 == 0 && i != 0) {
            printf(" ");
        }
    }
}
```

Validate IPv4 address

```c
int is_valid_ipv4(char *ip) {
    // 10.10.10.10
    char *p = ip;
    for (int part = 0; part < 4; part++) {
        int num = 0;
        int digits = 0;
        if (!isdigit((unsigned char)*p)) {
            return 0;
        }
        if (*p == '0' && isdigit((unsigned char)*(p + 1))) {
            return 0;
        }
        while (isdigit((unsigned char)*p)) {
            num = num * 10 + (*p - '0');
            digits++;
            if (digits > 3 || num > 255) {
                return 0;
            }
            p++;
        }
        if (part < 3) {
            if (*p != '.') {
                return 0;
            }
            p++;
        } 
        else {
            if (*p != '\0') {
                return 0;
            }
        }
    }
    return 1;
}
```

## Variable Length Array

## Tools

```
gcc -fsanitize=address -g program.c -o program
clang -fsanitize=address -g program.c -o program
```