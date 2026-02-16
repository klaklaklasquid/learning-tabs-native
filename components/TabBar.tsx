import { Ionicons } from '@expo/vector-icons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, View } from 'react-native';

function TabBar({ state, navigation }: BottomTabBarProps) {
  const getIconName = (routeName: string, isActive: boolean) => {
    switch (routeName) {
      case 'index':
        return isActive ? 'home' : 'home-outline';
      case 'Explore':
        return isActive ? 'compass' : 'compass-outline';
      case 'Profile':
        return isActive ? 'person' : 'person-outline';
      default:
        return 'help-outline';
    }
  };

  return (
    <View className="m-auto mb-10 w-10/12 flex-row rounded-full bg-white px-5 py-3">
      {state.routes.map((route, index) => {
        const isActive = state.index === index;

        const onPress = () => {
          if (!isActive) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            className="flex-1 items-center p-3"
          >
            <Ionicons
              name={getIconName(route.name, isActive)}
              size={28}
              color={isActive ? '#3b82f6' : '#9ca3af'}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default TabBar;
