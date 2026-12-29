// // Routes/sitemapRoutes.js
// const express = require('express');
// const router = express.Router();
// const { SitemapStream, streamToPromise } = require('sitemap');
// const { Readable } = require('stream');

// // --- Import your existing Mongoose Models here ---
// const Blog = require('../Models/Blog'); // Adjust paths/names to match your exact files
// const Listing = require('../Models/Listing');
// const City = require('../Models/City');
// const Category = require('../Models/Category');
// const CustomPage = require('../Models/CustomPage');

// router.get('/sitemap.xml', async (req, res) => {
//   try {
//     const BASE_URL = 'https://www.vetandpets.in'; // Change to your production frontend URL

//     // 1. Core static structural pages
//     const links = [
//       { url: '/', changefreq: 'daily', priority: 1.0 },
//       { url: '/blog', changefreq: 'daily', priority: 0.8 },
//       { url: '/contact-us', changefreq: 'monthly', priority: 0.4 },
//     ];

//     // 2. Fetch Dynamic Data concurrently to maximize performance
//     const [blogs, listings, cities, categories, customPages] = await Promise.all([
//       Blog.find({ isPublished: true }, 'slug updatedAt'), // Replace 'isPublished' if you don't use status flags
//       Listing.find({}, 'slug updatedAt'),
//       City.find({}, 'slug'),
//       Category.find({}, 'slug'),
//       CustomPage.find({}, 'slug updatedAt')
//     ]);

//     // 3. Push Dynamic routes into array maps matching your React Frontend paths
//     blogs.forEach(blog => {
//       links.push({ url: `/blog/${blog.slug}`, changefreq: 'weekly', priority: 0.7, lastmod: blog.updatedAt });
//     });

//     listings.forEach(item => {
//       links.push({ url: `/listing/${item.slug}`, changefreq: 'daily', priority: 0.8, lastmod: item.updatedAt });
//     });

//     cities.forEach(city => {
//       links.push({ url: `/city/${city.slug}`, changefreq: 'weekly', priority: 0.6 });
//     });

//     categories.forEach(cat => {
//       links.push({ url: `/category/${cat.slug}`, changefreq: 'weekly', priority: 0.6 });
//     });

//     customPages.forEach(page => {
//       links.push({ url: `/${page.slug}`, changefreq: 'monthly', priority: 0.5, lastmod: page.updatedAt });
//     });

//     // 4. Create and stream the structured XML mapping
//     const stream = new SitemapStream({ hostname: BASE_URL });
//     res.header('Content-Type', 'application/xml');

//     const xml = await streamToPromise(Readable.from(links).pipe(stream)).then(data => data.toString());
//     res.send(xml);

//   } catch (error) {
//     console.error('Sitemap Generation Error:', error);
//     res.status(500).end();
//   }
// });

// module.exports = router;
// Routes/sitemapRoutes.js
const express = require('express');
const router = express.Router();
const { SitemapStream, streamToPromise } = require('sitemap');
const { Readable } = require('stream');
const path = require('path');
const XLSX = require('xlsx');

// --- Import your existing Mongoose Models here ---
const Blog = require('../Models/Blog'); 
const Listing = require('../Models/Listing');
const City = require('../Models/City');
const Category = require('../Models/Category');
const CustomPage = require('../Models/CustomPage');


router.get('/sitemap.xml', async (req, res) => {
  try {
    const BASE_URL = 'https://www.vetandpets.in'; 

    // 1. Core static structural pages
    const links = [
      { url: '/', changefreq: 'daily', priority: 1.0 },
      { url: '/pet-grooming', changefreq: 'daily', priority: 0.9 },
      { url: '/pet-boarding', changefreq: 'daily', priority: 0.9 },
      { url: '/pet-boarding-chennai', changefreq: 'daily', priority: 0.9 },
      { url: '/pet-shops', changefreq: 'daily', priority: 0.9 },
      { url: '/pet-shops-south-india', changefreq: 'daily', priority: 0.9 },
      { url: '/golden-retriever-puppies-for-sale', changefreq: 'daily', priority: 0.9 },
      { url: '/chihuahua-puppies-for-sale', changefreq: 'daily', priority: 0.9 },
      { url: '/german-shepherd-puppies-for-sale', changefreq: 'daily', priority: 0.9 },
      { url: '/labrador-puppies-for-sale', changefreq: 'daily', priority: 0.9 },
      { url: '/doberman-puppies-for-sale', changefreq: 'daily', priority: 0.9 },
      { url: '/pet-friendly-hotels', changefreq: 'daily', priority: 0.9 },
      { url: '/dog-trainer', changefreq: 'daily', priority: 0.9 },
      { url: '/pet-adoption', changefreq: 'daily', priority: 0.9 },
      { url: '/pet-food', changefreq: 'daily', priority: 0.9 },
      { url: '/pet-cemeteries-and-crematoriums', changefreq: 'daily', priority: 0.9 },
      { url: '/persian-cat-for-sale', changefreq: 'daily', priority: 0.9 },
      { url: '/pet-insurance-in-india', changefreq: 'daily', priority: 0.9 },
      { url: '/pet-grooming-south-india', changefreq: 'daily', priority: 0.9 },
      { url: '/blog', changefreq: 'daily', priority: 0.8 },
      { url: '/contact-us', changefreq: 'monthly', priority: 0.4 },
    ];
    // Helper slugify function matching your frontend logic
    const createSlug = (text) => (text ? String(text).toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-') : '');

    // 2. Read the Excel file dynamically to get all area subpages
    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/pet-shop.xlsx'); 
      console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Areas) {
          const areaSlug = createSlug(row.Areas);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/pet-shop/${areaSlug}-chennai`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }

    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/golden-retriever.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Areas) {
          const areaSlug = createSlug(row.Areas);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/golden-retriever-puppies-for-sale/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }

    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/chihuahua.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Areas) {
          const areaSlug = createSlug(row.Areas);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/chihuahua-puppies-for-sale/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }

    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/german-shepherd.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Areas) {
          const areaSlug = createSlug(row.Areas);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/german-shepherd-puppies-for-sale/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }
    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/labrador.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Areas) {
          const areaSlug = createSlug(row.Areas);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/labrador-puppies-for-sale/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }

    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/doberman.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Areas) {
          const areaSlug = createSlug(row.Areas);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/doberman-puppies-for-sale/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }
    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/pet-friendly-hotels.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Areas) {
          const areaSlug = createSlug(row.Areas);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/pet-friendly-hotels/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }
    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/dog-trainer.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Areas) {
          const areaSlug = createSlug(row.Areas);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/dog-trainer/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }
    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/pet-adoption.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Cities) {
          const areaSlug = createSlug(row.Cities);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/pet-adoption/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }

    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/pet-foods.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Service) {
          const areaSlug = createSlug(row.Service);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/pet-food/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }

    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/pet-cemeteries.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.cities) {
          const areaSlug = createSlug(row.cities);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/pet-cemeteries-and-crematoriums/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }


    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/persian-cat.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Areas) {
          const areaSlug = createSlug(row.Areas);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/persian-cat-for-sale/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }


    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/pet-insurance.xlsx'); 
      //console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.categories) {
          const areaSlug = createSlug(row.categories);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/pet-insurance-in-india/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }

    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/pet-grooming-south-india.xlsx'); 
      console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.City) {
          const areaSlug = createSlug(row.City);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/pet-grooming-south-india/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }

    try {
      // Adjust the relative path to point to your actual Excel file location on the server
      const excelPath = path.join(__dirname, '../assets/pet-shops-south-india.xlsx'); 
      console.log("Path", excelPath);
      const workbook = XLSX.readFile(excelPath);
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      // Loop through each row and create the subpage URL pattern
      parsedRows.forEach(row => {
        if (row && row.Areas) {
          const areaSlug = createSlug(row.Areas);
          // This matches your frontend route: /pet-shop/:areaName
          links.push({
            url: `/pet-shops-south-india/${areaSlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (excelError) {
      console.error('Error reading Excel file for sitemap:', excelError);
    }
    try {
      const petBoardingExcelPath = path.join(__dirname, '../assets/pet-boarding.xlsx'); 
      const workbook = XLSX.readFile(petBoardingExcelPath);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      parsedRows.forEach(row => {
        if (row && row.City) {
          const citySlug = createSlug(row.City);
          links.push({
            url: `/pet-boarding/${citySlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (err) {
      console.error('Error reading pet-boarding.xlsx for sitemap:', err);
    }

    try {
      const petBoardingExcelPath = path.join(__dirname, '../assets/pet-boarding-chennai.xlsx'); 
      const workbook = XLSX.readFile(petBoardingExcelPath);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      parsedRows.forEach(row => {
        if (row && row.City) {
          const citySlug = createSlug(row.City);
          links.push({
            url: `/pet-boarding-chennai/${citySlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (err) {
      console.error('Error reading pet-boarding-chennai.xlsx for sitemap:', err);
    }
    try {
      const petGroomingExcelPath = path.join(__dirname, '../assets/content.xlsx'); 
      const workbook = XLSX.readFile(petGroomingExcelPath);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const parsedRows = XLSX.utils.sheet_to_json(sheet);

      parsedRows.forEach(row => {
        if (row && row.City) {
          const citySlug = createSlug(row.City);
          links.push({
            url: `/pet-grooming/${citySlug}`, 
            changefreq: 'weekly',
            priority: 0.7
          });
        }
      });
    } catch (err) {
      console.error('Error reading pet-boarding.xlsx for sitemap:', err);
    }

    // 2. Fetch Dynamic Data concurrently
    const [blogs, listings, cities, categories, customPages] = await Promise.all([
      Blog.find({ isPublished: true }, 'slug updatedAt'), 
      Listing.find({}, 'slug updatedAt'),
      City.find({}, 'slug'),
      Category.find({}, 'slug'),
      CustomPage.find({}, 'slug updatedAt')
    ]);

    // 3. Push Dynamic routes with explicit verification checks (Prevents "undefined")
    blogs.forEach(blog => {
      if (blog && blog.slug) {
        links.push({ url: `/blog/${blog.slug}`, changefreq: 'weekly', priority: 0.7, lastmod: blog.updatedAt });
      }
    });

    listings.forEach(item => {
      if (item && item.slug) {
        links.push({ url: `/listings/${item.slug}`, changefreq: 'daily', priority: 0.8, lastmod: item.updatedAt });
      }
    });

    cities.forEach(city => {
      if (city && city.slug) {
        links.push({ url: `/city/${city.slug}`, changefreq: 'weekly', priority: 0.6 });
      } else {
        // 💡 Useful debug help: if you see this in your terminal, your City model doesn't use "slug"
        console.warn(`Warning: Found a City document without a slug property: ID ${city._id}`);
      }
    });

    categories.forEach(cat => {
      if (cat && cat.slug) {
        links.push({ url: `/category/${cat.slug}`, changefreq: 'weekly', priority: 0.6 });
      } else {
        console.warn(`Warning: Found a Category document without a slug property: ID ${cat._id}`);
      }
    });

    customPages.forEach(page => {
      if (page && page.slug) {
        links.push({ url: `/${page.slug}`, changefreq: 'monthly', priority: 0.5, lastmod: page.updatedAt });
      }
    });

    // 4. Create and stream the structured XML mapping
    const stream = new SitemapStream({ hostname: BASE_URL });
    res.header('Content-Type', 'application/xml');

    const xml = await streamToPromise(Readable.from(links).pipe(stream)).then(data => data.toString());
    res.send(xml);

  } catch (error) {
    console.error('Sitemap Generation Error:', error);
    res.status(500).end();
  }
});

module.exports = router;