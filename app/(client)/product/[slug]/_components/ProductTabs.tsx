"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ProductTabs() {
  const tabItems = [
    {
      value: "description",
      label: "Description",
    },
    {
      value: "additional",
      label: "Additional Information",
    },
    {
      value: "reviews",
      label: "Reviews",
    },
  ];
  return (
    <div className="w-full max-w-3xl mb-10">
      <Tabs defaultValue="description" className="w-full">
        <TabsList className="flex w-full space-x-1 rounded-xl bg-emerald-900/10 p-1">
          {tabItems.map((tab, index) => (
            <TabsTrigger
              key={index}
              value={tab.value}
              className={`w-full rounded-lg py-2.5 text-xs md:text-sm font-medium tracking-wide transition-colors`}
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Description */}
        <TabsContent
          value="description"
          className="rounded-xl bg-white py-4 px-3 text-gray-600 text-sm"
        >
          In ducimus quod sed eum repellendus ea fugiat. Pariatur et illo at
          iure harum. Molestiae a itaque voluptas explicabo praesentium.
          Possimus omnis aut architecto et. Repellendus ab ipsa in non
          doloremque tenetur est doloremque. Quam in facere soluta consequatur
          voluptatem beatae asperiores. Qui quia itaque illo eos quibusdam
          voluptatem et. Est aut deserunt iste. Et ipsum eius ut odit deleniti.
          Officia praesentium ipsam perferendis possimus ex culpa voluptatem
          dolore. Aut id sit et vitae. Quis unde doloremque quisquam facere. In
          qui eos est voluptatem repudiandae blanditiis consequatur.
        </TabsContent>

        {/* Additional Info */}
        <TabsContent
          value="additional"
          className="rounded-xl bg-white py-4 px-3 text-gray-600 text-sm"
        >
          <ul className="list-disc pl-5 space-y-1">
            <li>Material: 100% Cotton</li>
            <li>Color: Navy Blue</li>
            <li>Available Sizes: S, M, L, XL</li>
          </ul>
        </TabsContent>

        {/* محتوى Reviews */}
        <TabsContent
          value="reviews"
          className="rounded-xl bg-white py-4 px-3 space-y-6"
        >
          {reviews.map((review, i) => (
            <div key={i} className="border-b border-gray-100 pb-3">
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, index) => (
                    <svg
                      key={index}
                      className={`w-4 h-4 ${
                        index < review.rating
                          ? "text-green-500"
                          : "text-gray-300"
                      }`}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 22 20"
                    >
                      <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-800">
                    {review.name}
                  </span>{" "}
                  - {review.date}
                </p>
              </div>
              <p className="mt-1 text-sm text-gray-600">{review.comment}</p>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}

const reviews = [
  {
    name: "Duc Pham",
    date: "July 21, 2021",
    rating: 5,
    comment:
      "I am 6 feet tall and 220 lbs. This shirt fit me perfectly in the chest and shoulders. My only complaint is that it is so long!",
  },
  {
    name: "Kenneth R. Myers",
    date: "July 21, 2021",
    rating: 5,
    comment:
      "The shirt was not the fabric I believed it to be. It says Classic Fit but feels different from my older ones.",
  },
  {
    name: "Mike Addington",
    date: "July 21, 2021",
    rating: 5,
    comment: "Real authentic quality, but fits slightly larger than expected.",
  },
  {
    name: "Ervin Arlington",
    date: "July 21, 2021",
    rating: 4,
    comment:
      "The quality is excellent as always. My husband loves the fit and durability of the polo shirts.",
  },
];
