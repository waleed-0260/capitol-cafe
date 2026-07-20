import { menuCategories, getDishesByCategory } from "@/data/menu";
import { DishCard } from "@/components/dish-card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { MenuStickyBar } from "@/components/menu-sticky-bar";

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 pb-24">
      <div className="mb-8 text-center">
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          The Menu
        </h1>
        <p className="mt-2 text-muted-foreground">
          Kopitiam classics, made the old-school way.
        </p>
      </div>

      <Tabs defaultValue="Popular">
        <TabsList className="mb-8 flex h-auto w-full flex-wrap justify-center gap-1 bg-secondary/60 p-1.5">
          {menuCategories.map((category) => (
            <TabsTrigger key={category} value={category} className="px-3 py-1.5">
              {category}
            </TabsTrigger>
          ))}
        </TabsList>

        {menuCategories.map((category) => (
          <TabsContent key={category} value={category}>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {getDishesByCategory(category).map((dish) => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <MenuStickyBar />
    </div>
  );
}
