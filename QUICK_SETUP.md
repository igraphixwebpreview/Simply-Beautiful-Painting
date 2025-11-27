# Quick Form Setup - Choose One Method

Your forms are ready! Just choose ONE of these methods:

## Option 1: PHP Mail (Easiest - If you have PHP hosting)

**This is already set up!** Just make sure:
1. Your website is hosted on a server with PHP
2. The `send-email.php` file is in the same folder as `index.html`
3. That's it! It works automatically! ✨

The form will automatically use PHP to send emails to **vtfslu@gmail.com**.

---

## Option 2: Web3Forms (Works anywhere - 30 seconds setup)

If you don't have PHP, use this:

1. Go to https://web3forms.com/
2. Enter your email: **vtfslu@gmail.com**
3. Click "Get Access Key"
4. Copy the access key
5. Open `assets/js/main.js`
6. Find line 1129: `const WEB3FORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE';`
7. Replace `'YOUR_ACCESS_KEY_HERE'` with your access key (keep the quotes)
8. Save the file

Done! The form will automatically use Web3Forms if PHP isn't available.

---

## Testing

1. Fill out the form on your website
2. Click Submit
3. You should see "Message Sent! ✓"
4. Check **vtfslu@gmail.com** inbox

---

## Which method should I use?

- **Have PHP hosting?** → Use Option 1 (already done!)
- **No PHP?** → Use Option 2 (Web3Forms - 30 seconds)

Both methods send emails to **vtfslu@gmail.com** automatically!


