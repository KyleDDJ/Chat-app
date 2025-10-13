import { STORIES } from "@/constants/MockData";
import React from "react";
import { ScrollView } from "react-native";
import Story from "./Story";

const Stories = () => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="py-3 border-b border-surface"
    >
      {STORIES.map(story => (
        <Story key={story.id} story={story} />
      ))}
    </ScrollView>
  );
};

export default Stories;
